"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { PassThrough } = require("node:stream");
const test = require("node:test");
const { buildApp } = require("./server.cjs");
const { maskSecret, normalizeChatUrl, readModelText, resolveFixture, PROVIDER_URLS } = require("./summary.cjs");

const SECRET = "sk-test-UNIQUE-9f3a-not-a-real-key";

function auth(token, payload) {
  const headers = { authorization: `Bearer ${token}` };
  if (payload !== undefined) headers["content-type"] = "application/json";
  return { headers, payload: payload === undefined ? undefined : JSON.stringify(payload) };
}

async function createApp(extra = {}) {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "cmf-summary-"));
  const lines = [];
  const stream = new PassThrough();
  stream.on("data", (chunk) => lines.push(String(chunk)));
  const logger = extra.captureLogs ? { level: "info", stream } : false;
  const { captureLogs, ...rest } = extra;
  const built = await buildApp({
    env: "test",
    dataDir,
    jwtSecret: "test-secret-test-secret-test",
    bcryptCost: 4,
    logger,
    testRelayWaitMs: 8000,
    host: "127.0.0.1",
    port: 0,
    ...rest,
  });
  return { ...built, dataDir, lines };
}

async function register(app, username = "sumuser") {
  const response = await app.inject({
    method: "POST",
    url: "/api/v1/auth/register",
    ...auth("", { username, displayName: "测试", password: "password1" }),
  });
  assert.equal(response.statusCode, 201, response.body);
  return response.json();
}

async function openPending(app, token, toolName = "Read") {
  const requestId = `req${Math.random().toString(16).slice(2, 10)}`;
  const relay = app.inject({
    method: "POST",
    url: "/api/v1/relay/requests",
    ...auth(token, {
      requestId,
      toolName,
      summary: "read notes",
      toolInput: { file_path: "C:/notes.txt" },
    }),
  });
  for (let attempt = 0; attempt < 50; attempt += 1) {
    const pending = await app.inject({ method: "GET", url: "/api/v1/relay/pending", ...auth(token) });
    const body = pending.json();
    if ((body.requests || []).some((item) => item.requestId === requestId)) return { requestId, relay };
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
  throw new Error("pending request did not appear");
}

async function postSummary(app, token, requestId, body = {}) {
  const response = await app.inject({
    method: "POST",
    url: `/api/v1/relay/requests/${requestId}/summary`,
    ...auth(token, body),
  });
  assert.equal(response.statusCode, 200, response.body);
  return response.json();
}

async function until(read, predicate) {
  let last;
  for (let attempt = 0; attempt < 40; attempt += 1) {
    last = await read();
    if (predicate(last)) return last;
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
  assert.fail(`condition not met: ${JSON.stringify(last)}`);
}

async function closeAll(app, relay, dataDir) {
  if (app) await app.close();
  if (relay) await relay.catch(() => {});
  fs.rmSync(dataDir, { recursive: true, force: true });
}

test("summary helpers", () => {
  assert.equal(resolveFixture(undefined), "off");
  assert.equal(resolveFixture(""), "off");
  assert.equal(resolveFixture("SUCCESS"), "success");
  assert.equal(resolveFixture("nope"), "off");
  assert.equal(maskSecret(SECRET).includes(SECRET), false);
  assert.equal(maskSecret("short"), "••••");
  assert.equal(normalizeChatUrl("https://api.deepseek.com/v1"), "https://api.deepseek.com/v1/chat/completions");
  assert.equal(normalizeChatUrl(PROVIDER_URLS.kimi), PROVIDER_URLS.kimi);
  assert.equal(normalizeChatUrl("https://user:secret@example.com/v1?api_key=abc"), "https://example.com/v1/chat/completions");
  assert.equal(normalizeChatUrl("https://open.bigmodel.cn/api/coding/paas/v4"), "https://open.bigmodel.cn/api/coding/paas/v4/chat/completions");
  assert.equal(normalizeChatUrl("https://open.bigmodel.cn/api/anthropic"), "https://open.bigmodel.cn/api/anthropic/v1/messages");
  assert.equal(normalizeChatUrl("https://open.bigmodel.cn/api/anthropic/v1/messages"), "https://open.bigmodel.cn/api/anthropic/v1/messages");
  assert.equal(normalizeChatUrl("https://open.bigmodel.cn/api/anthropic/chat/completions"), "https://open.bigmodel.cn/api/anthropic/v1/messages");
  assert.equal(normalizeChatUrl("file:///tmp/x"), null);
  assert.equal(readModelText({
    content: [
      { type: "thinking", thinking: "先想一下" },
      { type: "text", text: "请确认读取文件。" },
      { type: "text", text: "然后决定。" },
    ],
  }), "请确认读取文件。然后决定。");
  assert.equal(readModelText({ code: 500, msg: "404 NOT_FOUND", success: false }), "");
  assert.equal(readModelText({ choices: [{ message: { content: "OpenAI 摘要" } }] }), "OpenAI 摘要");
});

test("AC-1 default off does not call a model and keeps the decision shape", async () => {
  delete process.env.CMF_SUMMARY_FIXTURE;
  let calls = 0;
  const original = global.fetch;
  global.fetch = async () => {
    calls += 1;
    throw new Error(`should not fetch ${SECRET}`);
  };
  const { app, dataDir } = await createApp();
  let relay;
  try {
    const { token } = await register(app);
    const settings = await app.inject({ method: "GET", url: "/api/v1/summary/settings", ...auth(token) });
    assert.equal(settings.json().enabled, false);
    const pending = await openPending(app, token);
    relay = pending.relay;
    const summary = await postSummary(app, token, pending.requestId);
    assert.equal(summary.status, "off");
    assert.equal(summary.text, null);
    assert.equal(calls, 0);
    const decision = await app.inject({
      method: "POST",
      url: `/api/v1/relay/requests/${pending.requestId}/decision`,
      ...auth(token, { behavior: "allow", apiKey: SECRET, summaryText: "伪造摘要不应该出现" }),
    });
    assert.equal(decision.statusCode, 200, decision.body);
    const body = decision.json();
    assert.deepEqual(Object.keys(body).sort(), ["createdAt", "decidedAt", "deniedByRule", "expiresAt", "hookResponse", "request", "requestId", "sessionId", "status", "timeoutSeconds"]);
    assert.equal(body.hookResponse.hookSpecificOutput.hookEventName, "PermissionRequest");
    assert.deepEqual(body.hookResponse.hookSpecificOutput.decision, { behavior: "allow" });
    assert.equal(body.request.summary, "read notes");
    const packed = JSON.stringify(body);
    assert.equal(packed.includes(SECRET), false);
    assert.equal(packed.includes("伪造"), false);
    assert.equal(packed.includes("中文摘要"), false);
    const log = await app.inject({ method: "GET", url: "/api/v1/summary/call-log", ...auth(token) });
    const evidence = log.json();
    assert.equal(evidence.outboundCount, 0);
    assert.ok(evidence.noCallCount >= 1);
    assert.equal(evidence.entries.some((entry) => entry.kind === "call"), false);
    assert.equal(evidence.entries.some((entry) => entry.reason === "toggle_off"), true);
    assert.equal(JSON.stringify(evidence).includes(SECRET), false);
    await relay;
    relay = null;
  } finally {
    global.fetch = original;
    await closeAll(app, relay, dataDir);
  }
});

test("AC-2 and AC-3 shared toggle and incomplete selection do not call out", async () => {
  let calls = 0;
  const original = global.fetch;
  global.fetch = async () => {
    calls += 1;
    throw new Error(`should not fetch ${SECRET}`);
  };
  const { app, dataDir } = await createApp();
  let relay;
  try {
    const first = await register(app, "userone");
    const second = await register(app, "usertwo");
    await app.inject({ method: "PATCH", url: "/api/v1/summary/settings", ...auth(first.token, { enabled: true }) });
    const seen = await app.inject({ method: "GET", url: "/api/v1/summary/settings", ...auth(first.token) });
    assert.equal(seen.json().enabled, true);
    const other = await app.inject({ method: "GET", url: "/api/v1/summary/settings", ...auth(second.token) });
    assert.equal(other.json().enabled, false);
    const pending = await openPending(app, first.token);
    relay = pending.relay;
    const empty = await postSummary(app, first.token, pending.requestId);
    assert.equal(empty.hint, "未配置");
    assert.equal(empty.text, null);
    const created = await app.inject({
      method: "POST",
      url: "/api/v1/summary/keys",
      ...auth(first.token, { provider: "kimi", note: "主账号", modelName: "moonshot-v1-8k", apiKey: SECRET }),
    });
    assert.equal(created.statusCode, 201, created.body);
    assert.equal(created.json().item.requestUrl, PROVIDER_URLS.kimi);
    assert.equal(JSON.stringify(created.json()).includes(SECRET), false);
    const incomplete = await postSummary(app, first.token, pending.requestId);
    assert.equal(incomplete.hint, "请先选择");
    assert.equal(incomplete.text, null);
    await app.inject({ method: "PATCH", url: "/api/v1/summary/settings", ...auth(first.token, { enabled: false }) });
    const off = await postSummary(app, first.token, pending.requestId);
    assert.equal(off.status, "off");
    assert.equal(off.text, null);
    assert.equal(calls, 0);
    const log = await app.inject({ method: "GET", url: "/api/v1/summary/call-log", ...auth(first.token) });
    assert.equal(log.json().outboundCount, 0);
    const decision = await app.inject({
      method: "POST",
      url: `/api/v1/relay/requests/${pending.requestId}/decision`,
      ...auth(first.token, { behavior: "deny" }),
    });
    assert.equal(decision.json().hookResponse.hookSpecificOutput.decision.behavior, "deny");
    await relay;
    relay = null;
  } finally {
    global.fetch = original;
    await closeAll(app, relay, dataDir);
  }
});

test("AC-4 key CRUD stays masked and rejects unknown providers", async () => {
  const { app, dataDir, lines } = await createApp({ captureLogs: true });
  try {
    const { token } = await register(app, "keyuser");
    const bad = await app.inject({
      method: "POST",
      url: "/api/v1/summary/keys",
      ...auth(token, { provider: "openai", note: "x", modelName: "gpt", apiKey: SECRET, requestUrl: "https://example.com/v1" }),
    });
    assert.equal(bad.statusCode, 400);
    const created = await app.inject({
      method: "POST",
      url: "/api/v1/summary/keys",
      ...auth(token, { provider: "GLM", note: "智谱", modelName: "glm-4-flash", apiKey: SECRET, requestUrl: "https://example.com/v1" }),
    });
    assert.equal(created.statusCode, 201, created.body);
    const item = created.json().item;
    assert.equal(item.provider, "GLM");
    assert.equal(item.requestUrl, "https://example.com/v1/chat/completions");
    assert.equal(item.apiKeyMasked.includes(SECRET), false);
    const listed = await app.inject({ method: "GET", url: "/api/v1/summary/keys", ...auth(token) });
    assert.equal(JSON.stringify(listed.json()).includes(SECRET), false);
    const revealed = await app.inject({ method: "POST", url: `/api/v1/summary/keys/${item.id}/reveal`, ...auth(token, {}) });
    assert.equal(revealed.json().apiKey, SECRET);
    const updated = await app.inject({
      method: "PATCH",
      url: `/api/v1/summary/keys/${item.id}`,
      ...auth(token, { note: "已修改", modelName: "glm-4-plus" }),
    });
    assert.equal(updated.json().item.note, "已修改");
    assert.equal(updated.json().item.modelName, "glm-4-plus");
    assert.equal(JSON.stringify(updated.json()).includes(SECRET), false);
    const removed = await app.inject({ method: "DELETE", url: `/api/v1/summary/keys/${item.id}`, ...auth(token) });
    assert.equal(removed.statusCode, 204);
    const after = await app.inject({ method: "GET", url: "/api/v1/summary/keys", ...auth(token) });
    assert.deepEqual(after.json().items, []);
    assert.equal(lines.join("").includes(SECRET), false);
  } finally {
    await closeAll(app, null, dataDir);
  }
});

test("AC-6 fixture success and AC-7 slow or failed summaries do not block a decision", async () => {
  const original = global.fetch;
  global.fetch = async () => {
    throw new Error(`fixture must not fetch ${SECRET}`);
  };
  const slow = await createApp({ summaryFixture: "slow", summaryFixtureSlowMs: 500 });
  let relay;
  try {
    const { token } = await register(slow.app, "slowuser");
    const created = await slow.app.inject({
      method: "POST",
      url: "/api/v1/summary/keys",
      ...auth(token, { provider: "qwen", note: "通义", modelName: "qwen-plus", apiKey: SECRET }),
    });
    const keyId = created.json().item.id;
    await slow.app.inject({ method: "PATCH", url: "/api/v1/summary/settings", ...auth(token, { enabled: true, selectedKeyId: keyId }) });
    const pending = await openPending(slow.app, token);
    relay = pending.relay;
    const started = Date.now();
    const first = await postSummary(slow.app, token, pending.requestId);
    assert.ok(Date.now() - started < 400);
    assert.equal(first.status, "pending");
    assert.equal(first.text, null);
    const decision = await slow.app.inject({
      method: "POST",
      url: `/api/v1/relay/requests/${pending.requestId}/decision`,
      ...auth(token, { behavior: "allow" }),
    });
    assert.equal(decision.statusCode, 200, decision.body);
    assert.equal(decision.json().status, "decided");
    assert.equal(JSON.stringify(decision.json()).includes("待审批工具"), false);
    await relay;
    relay = null;
    const log = await slow.app.inject({ method: "GET", url: "/api/v1/summary/call-log", ...auth(token) });
    assert.equal(log.json().outboundCount, 0);
  } finally {
    await closeAll(slow.app, relay, slow.dataDir);
  }

  const failed = await createApp({ summaryFixture: "fail" });
  relay = null;
  try {
    const { token } = await register(failed.app, "failuser");
    const created = await failed.app.inject({
      method: "POST",
      url: "/api/v1/summary/keys",
      ...auth(token, { provider: "deepseek", note: "ds", modelName: "deepseek-chat", apiKey: SECRET }),
    });
    await failed.app.inject({
      method: "PATCH",
      url: "/api/v1/summary/settings",
      ...auth(token, { enabled: true, selectedKeyId: created.json().item.id }),
    });
    const pending = await openPending(failed.app, token);
    relay = pending.relay;
    await postSummary(failed.app, token, pending.requestId);
    const summary = await until(() => postSummary(failed.app, token, pending.requestId), (body) => body.status === "failed");
    assert.equal(summary.text, null);
    assert.equal(summary.failure, "摘要生成失败");
    const decision = await failed.app.inject({
      method: "POST",
      url: `/api/v1/relay/requests/${pending.requestId}/decision`,
      ...auth(token, { behavior: "deny" }),
    });
    assert.equal(decision.json().status, "decided");
    assert.equal(JSON.stringify(decision.json()).includes(SECRET), false);
    await relay;
    relay = null;
  } finally {
    await closeAll(failed.app, relay, failed.dataDir);
  }

  const success = await createApp({ summaryFixture: "success" });
  relay = null;
  try {
    const { token } = await register(success.app, "okuser");
    const created = await success.app.inject({
      method: "POST",
      url: "/api/v1/summary/keys",
      ...auth(token, { provider: "kimi", note: "k", modelName: "moonshot-v1-8k", apiKey: SECRET }),
    });
    await success.app.inject({
      method: "PATCH",
      url: "/api/v1/summary/settings",
      ...auth(token, { enabled: true, selectedKeyId: created.json().item.id }),
    });
    const pending = await openPending(success.app, token, "Read");
    relay = pending.relay;
    await postSummary(success.app, token, pending.requestId);
    const summary = await until(() => postSummary(success.app, token, pending.requestId), (body) => body.status === "ready");
    assert.equal(summary.label, "中文摘要");
    assert.match(summary.text, /待审批工具「Read」/);
    const again = await postSummary(success.app, token, pending.requestId);
    assert.equal(again.text, summary.text);
    const log = await success.app.inject({ method: "GET", url: "/api/v1/summary/call-log", ...auth(token) });
    assert.equal(log.json().outboundCount, 0);
    assert.equal(JSON.stringify(log.json()).includes(SECRET), false);
    await success.app.inject({
      method: "POST",
      url: `/api/v1/relay/requests/${pending.requestId}/decision`,
      ...auth(token, { behavior: "allow" }),
    });
    await relay;
    relay = null;
  } finally {
    global.fetch = original;
    await closeAll(success.app, relay, success.dataDir);
  }
});

test("real provider calls are logged once and the key stays out of logs and decisions", async () => {
  delete process.env.CMF_SUMMARY_FIXTURE;
  const original = global.fetch;
  let calls = 0;
  let seenAuth = "";
  let seenBody = "";
  global.fetch = async (url, options) => {
    calls += 1;
    seenAuth = options.headers.authorization;
    seenBody = options.body;
    if (calls === 1) return new Response(JSON.stringify({ choices: [{ message: { content: "请确认是否读取 notes.txt。" } }] }), { status: 200 });
    throw new Error(`second fetch ${SECRET}`);
  };
  const { app, dataDir, lines } = await createApp({ captureLogs: true });
  let relay;
  try {
    const { token } = await register(app, "liveuser");
    const created = await app.inject({
      method: "POST",
      url: "/api/v1/summary/keys",
      ...auth(token, { provider: "kimi", note: "k", modelName: "moonshot-v1-8k", apiKey: SECRET }),
    });
    await app.inject({
      method: "PATCH",
      url: "/api/v1/summary/settings",
      ...auth(token, { enabled: true, selectedKeyId: created.json().item.id }),
    });
    const pending = await openPending(app, token);
    relay = pending.relay;
    await postSummary(app, token, pending.requestId);
    const summary = await until(() => postSummary(app, token, pending.requestId), (body) => body.status === "ready");
    assert.equal(summary.text, "请确认是否读取 notes.txt。");
    assert.equal(calls, 1);
    assert.equal(seenAuth, `Bearer ${SECRET}`);
    assert.match(seenBody, /notes\.txt/);
    assert.equal(String(seenBody).includes(SECRET), false);
    const decision = await app.inject({
      method: "POST",
      url: `/api/v1/relay/requests/${pending.requestId}/decision`,
      ...auth(token, { behavior: "allow" }),
    });
    assert.equal(JSON.stringify(decision.json()).includes(summary.text), false);
    assert.equal(JSON.stringify(decision.json()).includes(SECRET), false);
    const log = await app.inject({ method: "GET", url: "/api/v1/summary/call-log", ...auth(token) });
    const evidence = log.json();
    assert.equal(evidence.outboundCount, 1);
    assert.equal(evidence.entries.some((entry) => entry.kind === "call" && entry.provider === "kimi"), true);
    assert.equal(JSON.stringify(evidence).includes(SECRET), false);
    assert.equal(lines.join("").includes(SECRET), false);
    await relay;
    relay = null;
  } finally {
    global.fetch = original;
    await closeAll(app, relay, dataDir);
  }
});

test("key test-connection does not log the secret or send approval text", async () => {
  const original = global.fetch;
  let seenBody = "";
  let seenAuth = "";
  global.fetch = async (_url, options) => {
    seenAuth = options.headers.authorization;
    seenBody = options.body;
    return new Response(JSON.stringify({ choices: [{ message: { content: "pong" } }] }), { status: 200, headers: { "content-type": "application/json" } });
  };
  const { app, dataDir, lines } = await createApp({ captureLogs: true });
  try {
    const { token } = await register(app, "probeuser");
    const created = await app.inject({
      method: "POST",
      url: "/api/v1/summary/keys",
      ...auth(token, { provider: "deepseek", note: "工作常用", modelName: "deepseek-chat", apiKey: SECRET }),
    });
    const keyId = created.json().item.id;
    lines.length = 0;
    const ok = await app.inject({
      method: "POST",
      url: "/api/v1/summary/keys/test",
      ...auth(token, { provider: "deepseek", modelName: "deepseek-chat", requestUrl: "https://api.deepseek.com/chat/completions", keyId }),
    });
    assert.equal(ok.statusCode, 200);
    assert.deepEqual(ok.json(), { ok: true });
    assert.equal(JSON.stringify(ok.json()).includes(SECRET), false);
    assert.equal(seenAuth, `Bearer ${SECRET}`);
    assert.match(seenBody, /"content":"ping"/);
    assert.equal(seenBody.includes("file_path"), false);
    assert.equal(lines.join("").includes(SECRET), false);
    global.fetch = async () => new Response("no", { status: 401 });
    const failed = await app.inject({
      method: "POST",
      url: "/api/v1/summary/keys/test",
      ...auth(token, { provider: "deepseek", modelName: "deepseek-chat", requestUrl: "https://api.deepseek.com", apiKey: SECRET }),
    });
    assert.deepEqual(failed.json(), { ok: false });
    assert.equal(JSON.stringify(failed.json()).includes(SECRET), false);
    let anthropicBody = "";
    let anthropicUrl = "";
    global.fetch = async (url, options) => {
      anthropicUrl = String(url);
      anthropicBody = options.body;
      return new Response(JSON.stringify({
        content: [
          { type: "thinking", thinking: "忽略" },
          { type: "text", text: "通了" },
        ],
      }), { status: 200, headers: { "content-type": "application/json" } });
    };
    const anthropic = await app.inject({
      method: "POST",
      url: "/api/v1/summary/keys/test",
      ...auth(token, {
        provider: "GLM",
        modelName: "glm-5",
        requestUrl: "https://open.bigmodel.cn/api/anthropic",
        apiKey: SECRET,
      }),
    });
    assert.deepEqual(anthropic.json(), { ok: true });
    assert.equal(anthropicUrl, "https://open.bigmodel.cn/api/anthropic/v1/messages");
    assert.match(anthropicBody, /"max_tokens":16/);
    assert.equal(anthropicBody.includes("chat/completions"), false);
    global.fetch = async () => new Response(JSON.stringify({ code: 500, msg: "404 NOT_FOUND", success: false }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
    const businessFail = await app.inject({
      method: "POST",
      url: "/api/v1/summary/keys/test",
      ...auth(token, {
        provider: "GLM",
        modelName: "glm-5",
        requestUrl: "https://open.bigmodel.cn/api/anthropic/v1/messages",
        apiKey: SECRET,
      }),
    });
    assert.deepEqual(businessFail.json(), { ok: false });
  } finally {
    global.fetch = original;
    await closeAll(app, null, dataDir);
  }
});

test("approval sheet wiring keeps the locked copy and window size", () => {
  const root = path.resolve(__dirname, "..");
  const web = fs.readFileSync(path.join(root, "web/web/_next/static/chunks/app/page-505a9135fa2f4721.js"), "utf8");
  const desktop = fs.readFileSync(path.join(root, "desktop/dist/assets/index-BjCFtX0Y.js"), "utf8");
  const main = fs.readFileSync(path.join(root, "desktop/electron/main.cjs"), "utf8");
  const client = fs.readFileSync(path.join(root, "web/web/cmf-summary.js"), "utf8");
  assert.equal(web.includes("这个会话现在没有审批。"), true);
  assert.equal(desktop.includes("这个会话现在没有审批。"), true);
  assert.equal(web.includes('desktop:!1'), true);
  assert.equal(web.includes("summary-main-host"), false);
  assert.equal(web.includes("summary-controls-host"), false);
  assert.equal(web.includes("审批中文摘要"), false);
  assert.equal(web.includes("summary-area-host"), true);
  assert.equal(web.includes("cc-switch"), false);
  assert.equal(web.includes("importCcSwitchOnce"), false);
  assert.equal(desktop.includes("desktop: true"), true);
  assert.equal(desktop.includes("summary-main-host"), true);
  assert.equal(desktop.includes("summary-controls-host"), false);
  assert.equal(desktop.includes("summary-area-host"), true);
  assert.equal(main.includes("width: 400"), true);
  assert.equal(main.includes("height: 800"), true);
  assert.equal(main.includes('ipcMain.handle("cc-switch:import-once"'), true);
  assert.equal(client.includes("审批中文摘要"), true);
  assert.equal(client.includes("模型密钥"), true);
  assert.equal(client.includes("请先添加密钥"), true);
  assert.equal(client.includes("从 CC Switch 同步"), true);
  assert.equal(client.includes("正在同步…"), true);
  assert.equal(client.includes("已导入 "), true);
  assert.equal(client.includes("未找到可用的CC switch数据"), true);
  assert.equal(client.includes("无法读取 CC Switch 库（文件不存在或格式不支持），请手动管理 API Key"), true);
  assert.equal(client.includes("测试连接"), true);
  assert.equal(client.includes("连接成功"), true);
  assert.equal(client.includes("连接失败"), true);
  assert.equal(client.includes("同步失败，未找到 CC Switch 数据"), false);
  assert.equal(client.includes("if (!ctx.desktop)"), true);
  const { shouldOfferCcSwitchImport, summaryLayout, summaryScrollPlan } = require("../web/web/cmf-summary.js");
  const desktopClient = fs.readFileSync(path.join(root, "desktop/dist/cmf-summary.js"), "utf8");
  const desktopCss = fs.readFileSync(path.join(root, "desktop/dist/assets/index-CGPOEEfI.css"), "utf8");
  const webCss = fs.readFileSync(path.join(root, "web/web/_next/static/css/ea3757cd7e55acff.css"), "utf8");
  assert.equal(client.includes("max-height:4.5rem"), false);
  assert.equal(desktopClient.includes("max-height:300px"), true);
  assert.equal(client.includes("max-height:300px"), true);
  assert.equal(summaryLayout("短 摘 要\n").count, 3);
  assert.equal(summaryLayout("短 摘 要\n").long, false);
  assert.equal(summaryLayout(`${"字".repeat(299)}\n`).long, false);
  assert.equal(summaryLayout(`${"字".repeat(300)} `).long, true);
  const ready = { enabled: true, status: "ready", text: "字".repeat(320) };
  assert.equal(summaryScrollPlan({ stamp: "", text: "", scrollTop: 0 }, ready).keep, false);
  assert.equal(summaryScrollPlan({ stamp: "", text: "", scrollTop: 80 }, ready).scrollTop, 0);
  const again = summaryScrollPlan({ stamp: ["ready", ready.text, "", ""].join("\u0001"), text: ready.text, scrollTop: 240 }, ready);
  assert.equal(again.keep, true);
  assert.equal(again.scrollTop, 240);
  const changed = { ...ready, text: `${ready.text}更多` };
  assert.equal(summaryScrollPlan({ stamp: ["ready", ready.text, "", ""].join("\u0001"), text: ready.text, scrollTop: 240 }, changed).scrollTop, 0);
  assert.match(desktopCss, /\.cmf-approval-scroll\{[^}]*min-height:120px/);
  assert.match(webCss, /\[data-approval-scroll\]\{[^}]*min-height:120px/);
  assert.match(webCss, /max-height:calc\(100dvh - 166px\)!important/);
  assert.equal(shouldOfferCcSwitchImport({ desktop: false }, { importCcSwitchOnce() {} }), false);
  assert.equal(shouldOfferCcSwitchImport({ desktop: true }, {}), false);
  assert.equal(shouldOfferCcSwitchImport({ desktop: true }, { importCcSwitchOnce() {} }), true);
});
