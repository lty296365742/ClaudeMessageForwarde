"use strict";

// Binding cut 2026-12-07 (18:11): shared Chinese approval summary.
// Production calls the selected provider. A fixture runs only when
// CMF_SUMMARY_FIXTURE is explicitly success, slow, or fail.
// No-call evidence is table summary_call_log and GET /api/v1/summary/call-log.
// kind "call" is an outbound model request. kind "no_call" is not.

const crypto = require("node:crypto");

const PROVIDER_URLS = {
  kimi: "https://api.moonshot.cn/v1/chat/completions",
  qwen: "https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions",
  deepseek: "https://api.deepseek.com/chat/completions",
  GLM: "https://open.bigmodel.cn/api/paas/v4/chat/completions",
};

const PROVIDERS = Object.keys(PROVIDER_URLS);
const ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$/;
const STALE_PENDING_MS = 90000;

const messages = {
  provider: "供应商只能是 kimi、qwen、deepseek、GLM",
  apiKey: "请填写 API Key",
  url: "请求地址要以 http:// 或 https:// 开头",
  model: "模型名称最多 120 个字符",
  note: "备注最多 200 个字符",
  notFound: "没有这条密钥",
  request: "没有这个审批请求",
  invalid: "提交的内容不正确",
};

function maskSecret(secret) {
  const value = typeof secret === "string" ? secret : "";
  if (value.length <= 8) return "••••";
  return `••••${value.slice(-4)}`;
}

function resolveFixture(explicit) {
  const raw = explicit !== undefined && explicit !== null ? explicit : process.env.CMF_SUMMARY_FIXTURE;
  if (raw == null) return "off";
  const value = String(raw).trim().toLowerCase();
  if (value === "success" || value === "slow" || value === "fail") return value;
  return "off";
}

function resolveSlowMs(explicit) {
  const raw = explicit !== undefined && explicit !== null ? explicit : process.env.CMF_SUMMARY_FIXTURE_SLOW_MS;
  if (raw == null || raw === "") return 8000;
  const parsed = Number(raw);
  if (!Number.isInteger(parsed) || parsed < 0 || parsed > 60000) return 8000;
  return parsed;
}

function isAnthropicMessagesUrl(requestUrl) {
  try {
    const path = new URL(requestUrl).pathname.replace(/\/+$/, "");
    return path.includes("/api/anthropic") || path.endsWith("/v1/messages");
  } catch {
    return false;
  }
}

function normalizeChatUrl(raw) {
  let url;
  try {
    url = new URL(String(raw).trim());
  } catch {
    return null;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return null;
  url.username = "";
  url.password = "";
  for (const name of ["key", "api_key", "apiKey", "token", "access_token"]) url.searchParams.delete(name);
  let path = url.pathname.replace(/\/+$/, "");
  if (path.includes("/api/anthropic") || path.endsWith("/v1/messages")) {
    if (path.endsWith("/chat/completions")) path = path.slice(0, -"/chat/completions".length).replace(/\/+$/, "");
    if (path.endsWith("/v1/messages")) url.pathname = path;
    else if (path.endsWith("/v1")) url.pathname = `${path}/messages`;
    else url.pathname = `${path}/v1/messages`;
    return url.toString();
  }
  if (!path.endsWith("/chat/completions")) url.pathname = `${path}/chat/completions`;
  else url.pathname = path;
  return url.toString();
}

function providerChatBody(requestUrl, modelName, messages, options = {}) {
  if (isAnthropicMessagesUrl(requestUrl)) {
    const system = messages.filter((item) => item.role === "system").map((item) => item.content).filter(Boolean).join("\n");
    const dialog = messages.filter((item) => item.role !== "system");
    const body = {
      model: modelName,
      max_tokens: options.maxTokens || 1024,
      messages: dialog.length ? dialog : [{ role: "user", content: "ping" }],
    };
    if (system) body.system = system;
    return body;
  }
  const body = { model: modelName, messages };
  if (options.temperature != null) body.temperature = options.temperature;
  if (options.maxTokens != null) body.max_tokens = options.maxTokens;
  return body;
}

function providerChatHeaders(requestUrl, apiKey) {
  const headers = {
    "content-type": "application/json",
    accept: "application/json",
    authorization: `Bearer ${apiKey}`,
  };
  if (isAnthropicMessagesUrl(requestUrl)) {
    headers["x-api-key"] = apiKey;
    headers["anthropic-version"] = "2023-06-01";
  }
  return headers;
}

async function probeChat({ requestUrl, apiKey, modelName }) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(requestUrl, {
      method: "POST",
      headers: providerChatHeaders(requestUrl, apiKey),
      body: JSON.stringify(providerChatBody(requestUrl, modelName, [{ role: "user", content: "ping" }], { maxTokens: 16 })),
      signal: controller.signal,
    });
    const payload = await response.json().catch(() => null);
    if (!response.ok || !payload || payload.success === false) return false;
    return Boolean(readModelText(payload).trim());
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

function scrub(text, secret) {
  let value = typeof text === "string" ? text : "";
  if (secret) value = value.split(secret).join("");
  return value.trim().slice(0, 1200);
}

function ensureSchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS summary_settings (
      user_id TEXT PRIMARY KEY REFERENCES users(id),
      enabled INTEGER NOT NULL DEFAULT 0,
      selected_key_id TEXT,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS summary_api_keys (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id),
      provider TEXT NOT NULL,
      note TEXT NOT NULL DEFAULT '',
      request_url TEXT NOT NULL,
      api_key TEXT NOT NULL,
      model_name TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS summary_api_keys_user ON summary_api_keys(user_id, created_at);

    CREATE TABLE IF NOT EXISTS summary_results (
      user_id TEXT NOT NULL,
      request_id TEXT NOT NULL,
      fingerprint TEXT NOT NULL,
      status TEXT NOT NULL,
      text TEXT,
      error_code TEXT,
      started_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (user_id, request_id, fingerprint)
    );

    CREATE TABLE IF NOT EXISTS summary_call_log (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT NOT NULL,
      request_id TEXT,
      kind TEXT NOT NULL,
      reason TEXT NOT NULL,
      outcome TEXT NOT NULL,
      provider TEXT,
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS summary_call_log_user ON summary_call_log(user_id, created_at);
  `);
}

function nowIso() {
  return new Date().toISOString();
}

function getSettings(db, userId) {
  const row = db.prepare("SELECT enabled, selected_key_id FROM summary_settings WHERE user_id = ?").get(userId);
  if (!row) return { enabled: false, selectedKeyId: null };
  return { enabled: row.enabled === 1, selectedKeyId: row.selected_key_id || null };
}

function saveSettings(db, userId, settings) {
  db.prepare(
    `INSERT INTO summary_settings (user_id, enabled, selected_key_id, updated_at)
     VALUES (?, ?, ?, ?)
     ON CONFLICT(user_id) DO UPDATE SET
       enabled = excluded.enabled,
       selected_key_id = excluded.selected_key_id,
       updated_at = excluded.updated_at`
  ).run(userId, settings.enabled ? 1 : 0, settings.selectedKeyId, nowIso());
}

function listKeyRows(db, userId) {
  return db.prepare(
    `SELECT id, user_id, provider, note, request_url, api_key, model_name, created_at, updated_at
     FROM summary_api_keys WHERE user_id = ? ORDER BY created_at ASC, id ASC`
  ).all(userId);
}

function toPublicKey(row) {
  return {
    id: row.id,
    provider: row.provider,
    note: row.note,
    requestUrl: row.request_url,
    modelName: row.model_name,
    apiKeyMasked: maskSecret(row.api_key),
    hasApiKey: Boolean(row.api_key && String(row.api_key).trim()),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function findKey(db, userId, id) {
  if (!id) return undefined;
  return db.prepare("SELECT * FROM summary_api_keys WHERE id = ? AND user_id = ?").get(id, userId);
}

function fingerprintOf(row) {
  return crypto.createHash("sha256").update([row.id, row.provider, row.request_url, row.model_name, row.updated_at].join("\n")).digest("hex").slice(0, 32);
}

function keyIsComplete(row) {
  if (!row) return false;
  if (!PROVIDER_URLS[row.provider]) return false;
  if (!row.api_key || !String(row.api_key).trim()) return false;
  if (!row.model_name || !String(row.model_name).trim()) return false;
  if (!row.request_url || !normalizeChatUrl(row.request_url)) return false;
  return true;
}

function incompleteHint(db, userId) {
  const rows = listKeyRows(db, userId);
  if (rows.length === 0) return "未配置";
  return "请先选择";
}

function recordLog(db, entry) {
  const provider = PROVIDER_URLS[entry.provider] ? entry.provider : null;
  if (entry.kind !== "call") {
    const since = new Date(Date.now() - 60000).toISOString();
    const recent = db.prepare(
      `SELECT id FROM summary_call_log
       WHERE user_id = ? AND ifnull(request_id, '') = ifnull(?, '') AND kind = ? AND reason = ? AND created_at > ?`
    ).get(entry.userId, entry.requestId || null, entry.kind, entry.reason, since);
    if (recent) return;
  }
  db.prepare(
    `INSERT INTO summary_call_log (user_id, request_id, kind, reason, outcome, provider, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  ).run(entry.userId, entry.requestId || null, entry.kind, entry.reason, entry.outcome, provider, nowIso());
}

function viewOff() {
  return { enabled: false, status: "off", label: "中文摘要", text: null, hint: null, failure: null };
}

function viewIncomplete(hint) {
  return { enabled: true, status: "incomplete", label: "中文摘要", text: null, hint, failure: null };
}

function viewPending() {
  return { enabled: true, status: "pending", label: "中文摘要", text: null, hint: "正在生成中文摘要…", failure: null };
}

function viewFailed() {
  return { enabled: true, status: "failed", label: "中文摘要", text: null, hint: null, failure: "摘要生成失败" };
}

function viewReady(text) {
  return { enabled: true, status: "ready", label: "中文摘要", text, hint: null, failure: null };
}

function sendError(reply, status, code, message) {
  return reply.status(status).send({ error: { code, message } });
}

function cleanText(value, max) {
  return String(value ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);
}

function readInput(body, { partial }) {
  const source = body && typeof body === "object" && !Array.isArray(body) ? body : {};
  const has = (name) => Object.prototype.hasOwnProperty.call(source, name);
  if (!partial && !has("provider")) return { error: messages.provider };
  let provider;
  if (has("provider") || !partial) {
    provider = source.provider;
    if (!PROVIDER_URLS[provider]) return { error: messages.provider };
  }
  let note;
  if (has("note") || !partial) note = cleanText(source.note, 200);
  if (note != null && [...note].length > 200) return { error: messages.note };
  let modelName;
  if (has("modelName") || !partial) {
    modelName = cleanText(source.modelName, 120);
    if (modelName.length > 120) return { error: messages.model };
  }
  let requestUrl;
  if (has("requestUrl") || !partial) {
    const raw = cleanText(source.requestUrl, 500);
    if (!raw && provider) requestUrl = PROVIDER_URLS[provider];
    else if (!raw && partial) requestUrl = undefined;
    else {
      requestUrl = normalizeChatUrl(raw);
      if (!requestUrl) return { error: messages.url };
    }
  }
  let apiKey;
  if (has("apiKey") || !partial) {
    apiKey = typeof source.apiKey === "string" ? source.apiKey.trim() : "";
    if (!apiKey) return { error: messages.apiKey };
    if (apiKey.length > 4000) return { error: messages.apiKey };
  }
  return { provider, note, requestUrl, modelName, apiKey };
}

function fixtureText(row) {
  const tool = cleanText(row.tool_name, 80) || "未命名工具";
  return `待审批工具「${tool}」，请查看下方完整原文后决定。`;
}

function approvalPrompt(row) {
  let pretty = String(row.tool_input ?? "");
  try {
    pretty = JSON.stringify(JSON.parse(pretty), null, 2);
  } catch {
    pretty = String(row.tool_input ?? "");
  }
  if (pretty.length > 20000) pretty = `${pretty.slice(0, 20000)}\n…`;
  const lines = [`工具名称：${row.tool_name}`];
  if (row.summary) lines.push(`原有短摘要：${row.summary}`);
  lines.push("待审批内容：", pretty);
  return lines.join("\n");
}

function textFromParts(content) {
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return "";
  return content.map((part) => {
    if (typeof part === "string") return part;
    if (!part || typeof part !== "object" || part.type === "thinking") return "";
    return typeof part.text === "string" ? part.text : "";
  }).join("");
}

function readModelText(payload) {
  if (!payload || typeof payload !== "object" || payload.success === false) return "";
  const choice = Array.isArray(payload.choices) ? payload.choices[0] : null;
  const content = choice && choice.message ? choice.message.content : null;
  const fromChoice = textFromParts(content);
  if (fromChoice.trim()) return fromChoice;
  const fromAnthropic = textFromParts(payload.content);
  if (fromAnthropic.trim()) return fromAnthropic;
  if (typeof payload.output_text === "string") return payload.output_text;
  return "";
}

function registerSummary(app, db, requireAccount, options = {}) {
  ensureSchema(db);
  const fixture = resolveFixture(options.fixture);
  const slowMs = resolveSlowMs(options.fixtureSlowMs);
  const jobs = new Set();

  app.addHook("onClose", async () => {
    for (const job of jobs) {
      job.aborted = true;
      if (job.timer) clearTimeout(job.timer);
    }
    jobs.clear();
  });

  function markResult(userId, requestId, fingerprint, status, text, errorCode) {
    db.prepare(
      `UPDATE summary_results
       SET status = ?, text = ?, error_code = ?, updated_at = ?
       WHERE user_id = ? AND request_id = ? AND fingerprint = ?`
    ).run(status, text, errorCode, nowIso(), userId, requestId, fingerprint);
  }

  function resultView(row) {
    if (!row) return null;
    if (row.status === "pending") {
      const age = Date.now() - Date.parse(row.started_at);
      if (Number.isFinite(age) && age > STALE_PENDING_MS) {
        markResult(row.user_id, row.request_id, row.fingerprint, "failed", null, "stale");
        return viewFailed();
      }
      return viewPending();
    }
    if (row.status === "ready" && row.text) return viewReady(row.text);
    if (row.status === "failed") return viewFailed();
    return null;
  }

  async function generate(job) {
    if (job.aborted) return;
    const settings = getSettings(db, job.userId);
    const key = findKey(db, job.userId, job.keyId);
    if (!settings.enabled || !key || fingerprintOf(key) !== job.fingerprint || !keyIsComplete(key)) {
      db.prepare("DELETE FROM summary_results WHERE user_id = ? AND request_id = ? AND fingerprint = ? AND status = 'pending'").run(job.userId, job.requestId, job.fingerprint);
      return;
    }
    const requestRow = db.prepare("SELECT * FROM relay_requests WHERE request_id = ? AND user_id = ?").get(job.requestId, job.userId);
    if (!requestRow || job.aborted) {
      markResult(job.userId, job.requestId, job.fingerprint, "failed", null, "missing");
      return;
    }
    try {
      if (fixture === "fail") {
        recordLog(db, { userId: job.userId, requestId: job.requestId, kind: "fixture", reason: "fail", outcome: "failed", provider: key.provider });
        markResult(job.userId, job.requestId, job.fingerprint, "failed", null, "fixture_fail");
        return;
      }
      if (fixture === "slow") {
        await new Promise((resolve) => {
          job.timer = setTimeout(resolve, slowMs);
        });
        job.timer = null;
        if (job.aborted) return;
        const again = getSettings(db, job.userId);
        if (!again.enabled) {
          db.prepare("DELETE FROM summary_results WHERE user_id = ? AND request_id = ? AND fingerprint = ?").run(job.userId, job.requestId, job.fingerprint);
          return;
        }
      }
      if (fixture === "success" || fixture === "slow") {
        const text = fixtureText(requestRow);
        recordLog(db, { userId: job.userId, requestId: job.requestId, kind: "fixture", reason: fixture, outcome: "succeeded", provider: key.provider });
        markResult(job.userId, job.requestId, job.fingerprint, "ready", text, null);
        return;
      }
      const endpoint = normalizeChatUrl(key.request_url);
      if (!endpoint) {
        markResult(job.userId, job.requestId, job.fingerprint, "failed", null, "bad_url");
        return;
      }
      recordLog(db, { userId: job.userId, requestId: job.requestId, kind: "call", reason: "provider", outcome: "started", provider: key.provider });
      const response = await fetch(endpoint, {
        method: "POST",
        headers: providerChatHeaders(endpoint, key.api_key),
        body: JSON.stringify(providerChatBody(
          endpoint,
          key.model_name,
          [
            { role: "system", content: "请用中文概括这条待审批请求。只根据给定内容，不要补充未出现的操作，不要输出密钥。两三句话即可。" },
            { role: "user", content: approvalPrompt(requestRow) },
          ],
          { temperature: 0.2, maxTokens: 1024 },
        )),
        signal: AbortSignal.timeout(20000),
      });
      if (job.aborted) return;
      const payload = await response.json().catch(() => null);
      if (!response.ok || !payload || payload.success === false) {
        markResult(job.userId, job.requestId, job.fingerprint, "failed", null, "provider_error");
        return;
      }
      const text = scrub(readModelText(payload), key.api_key);
      if (!text) {
        markResult(job.userId, job.requestId, job.fingerprint, "failed", null, "empty");
        return;
      }
      markResult(job.userId, job.requestId, job.fingerprint, "ready", text, null);
    } catch {
      if (job.aborted) return;
      try {
        markResult(job.userId, job.requestId, job.fingerprint, "failed", null, "provider_error");
      } catch {
        // The database may already be closed during shutdown.
      }
    }
  }

  function schedule(userId, requestId, key, retry) {
    const fingerprint = fingerprintOf(key);
    const existing = db.prepare(
      "SELECT * FROM summary_results WHERE user_id = ? AND request_id = ? AND fingerprint = ?"
    ).get(userId, requestId, fingerprint);
    if (existing && existing.status === "pending" && !retry) return resultView(existing);
    if (existing && existing.status === "ready" && existing.text && !retry) return viewReady(existing.text);
    if (existing && existing.status === "failed" && !retry) return viewFailed();
    if (existing && retry && existing.status === "pending") return resultView(existing);
    const started = nowIso();
    if (existing) {
      db.prepare(
        `UPDATE summary_results
         SET status = 'pending', text = NULL, error_code = NULL, started_at = ?, updated_at = ?
         WHERE user_id = ? AND request_id = ? AND fingerprint = ?`
      ).run(started, started, userId, requestId, fingerprint);
    } else {
      try {
        db.prepare(
          `INSERT INTO summary_results (user_id, request_id, fingerprint, status, text, error_code, started_at, updated_at)
           VALUES (?, ?, ?, 'pending', NULL, NULL, ?, ?)`
        ).run(userId, requestId, fingerprint, started, started);
      } catch (error) {
        if (!String(error && error.code).includes("CONSTRAINT")) throw error;
        const current = db.prepare(
          "SELECT * FROM summary_results WHERE user_id = ? AND request_id = ? AND fingerprint = ?"
        ).get(userId, requestId, fingerprint);
        return resultView(current) || viewPending();
      }
    }
    const job = { userId, requestId, keyId: key.id, fingerprint, aborted: false, timer: null };
    jobs.add(job);
    setImmediate(() => {
      generate(job).finally(() => jobs.delete(job));
    });
    return viewPending();
  }

  function summarize(userId, requestId, retry) {
    const owned = db.prepare("SELECT request_id FROM relay_requests WHERE request_id = ? AND user_id = ?").get(requestId, userId);
    if (!owned) return { missing: true };
    const settings = getSettings(db, userId);
    if (!settings.enabled) {
      recordLog(db, { userId, requestId, kind: "no_call", reason: "toggle_off", outcome: "skipped", provider: null });
      return viewOff();
    }
    const key = findKey(db, userId, settings.selectedKeyId);
    if (!keyIsComplete(key)) {
      recordLog(db, { userId, requestId, kind: "no_call", reason: "incomplete", outcome: "skipped", provider: key && key.provider });
      return viewIncomplete(incompleteHint(db, userId));
    }
    return schedule(userId, requestId, key, retry);
  }

  app.get("/api/v1/summary/settings", async (request, reply) => {
    const account = await requireAccount(request, reply);
    if (!account) return;
    const settings = getSettings(db, account.id);
    return { enabled: settings.enabled, selectedKeyId: settings.selectedKeyId, providers: PROVIDERS, defaultUrls: PROVIDER_URLS };
  });

  app.patch("/api/v1/summary/settings", async (request, reply) => {
    const account = await requireAccount(request, reply);
    if (!account) return;
    const body = request.body && typeof request.body === "object" ? request.body : {};
    const current = getSettings(db, account.id);
    let enabled = current.enabled;
    let selectedKeyId = current.selectedKeyId;
    if (Object.prototype.hasOwnProperty.call(body, "enabled")) {
      if (typeof body.enabled !== "boolean") return sendError(reply, 400, "INVALID_INPUT", messages.invalid);
      enabled = body.enabled;
    }
    if (Object.prototype.hasOwnProperty.call(body, "selectedKeyId")) {
      if (body.selectedKeyId == null || body.selectedKeyId === "") selectedKeyId = null;
      else if (typeof body.selectedKeyId !== "string" || !findKey(db, account.id, body.selectedKeyId)) {
        return sendError(reply, 400, "INVALID_INPUT", messages.notFound);
      } else selectedKeyId = body.selectedKeyId;
    }
    saveSettings(db, account.id, { enabled, selectedKeyId });
    return { enabled, selectedKeyId };
  });

  app.get("/api/v1/summary/keys", { logLevel: "warn" }, async (request, reply) => {
    const account = await requireAccount(request, reply);
    if (!account) return;
    return { items: listKeyRows(db, account.id).map(toPublicKey) };
  });

  app.post("/api/v1/summary/keys", { logLevel: "warn" }, async (request, reply) => {
    const account = await requireAccount(request, reply);
    if (!account) return;
    const input = readInput(request.body, { partial: false });
    if (input.error) return sendError(reply, 400, "INVALID_INPUT", input.error);
    const stamp = nowIso();
    const row = {
      id: `key_${crypto.randomUUID()}`,
      user_id: account.id,
      provider: input.provider,
      note: input.note || "",
      request_url: input.requestUrl,
      api_key: input.apiKey,
      model_name: input.modelName || "",
      created_at: stamp,
      updated_at: stamp,
    };
    db.prepare(
      `INSERT INTO summary_api_keys (id, user_id, provider, note, request_url, api_key, model_name, created_at, updated_at)
       VALUES (@id, @user_id, @provider, @note, @request_url, @api_key, @model_name, @created_at, @updated_at)`
    ).run(row);
    return reply.status(201).send({ item: toPublicKey(row) });
  });

  app.post("/api/v1/summary/keys/test", { logLevel: "warn" }, async (request, reply) => {
    const account = await requireAccount(request, reply);
    if (!account) return;
    const body = request.body && typeof request.body === "object" ? request.body : {};
    const provider = body.provider;
    const modelName = cleanText(body.modelName, 120);
    const requestUrl = normalizeChatUrl(body.requestUrl || (PROVIDER_URLS[provider] || ""));
    let apiKey = typeof body.apiKey === "string" ? body.apiKey.trim() : "";
    if (!apiKey && typeof body.keyId === "string") {
      const stored = findKey(db, account.id, body.keyId);
      apiKey = stored ? String(stored.api_key || "") : "";
    }
    if (!PROVIDER_URLS[provider] || !modelName || !requestUrl || !apiKey) return { ok: false };
    const ok = await probeChat({ requestUrl, apiKey, modelName });
    return { ok };
  });

  app.post("/api/v1/summary/keys/bulk", { logLevel: "warn" }, async (request, reply) => {
    const account = await requireAccount(request, reply);
    if (!account) return;
    const items = request.body && Array.isArray(request.body.items) ? request.body.items : null;
    if (!items || items.length > 50) return sendError(reply, 400, "INVALID_INPUT", messages.invalid);
    const existing = listKeyRows(db, account.id);
    let created = 0;
    let skipped = 0;
    const insert = db.prepare(
      `INSERT INTO summary_api_keys (id, user_id, provider, note, request_url, api_key, model_name, created_at, updated_at)
       VALUES (@id, @user_id, @provider, @note, @request_url, @api_key, @model_name, @created_at, @updated_at)`
    );
    const tx = db.transaction((rows) => {
      for (const candidate of rows) {
        const input = readInput(candidate, { partial: false });
        if (input.error) {
          skipped += 1;
          continue;
        }
        const duplicate = existing.some((row) => row.provider === input.provider && row.request_url === input.requestUrl && row.model_name === (input.modelName || "") && row.api_key === input.apiKey);
        if (duplicate) {
          skipped += 1;
          continue;
        }
        const stamp = nowIso();
        const row = {
          id: `key_${crypto.randomUUID()}`,
          user_id: account.id,
          provider: input.provider,
          note: input.note || "",
          request_url: input.requestUrl,
          api_key: input.apiKey,
          model_name: input.modelName || "",
          created_at: stamp,
          updated_at: stamp,
        };
        insert.run(row);
        existing.push(row);
        created += 1;
      }
    });
    tx(items);
    return { created, skipped, items: listKeyRows(db, account.id).map(toPublicKey) };
  });

  app.patch("/api/v1/summary/keys/:id", { logLevel: "warn" }, async (request, reply) => {
    const account = await requireAccount(request, reply);
    if (!account) return;
    const current = findKey(db, account.id, request.params && request.params.id);
    if (!current) return sendError(reply, 404, "NOT_FOUND", messages.notFound);
    const input = readInput(request.body, { partial: true });
    if (input.error) return sendError(reply, 400, "INVALID_INPUT", input.error);
    const next = {
      provider: input.provider || current.provider,
      note: input.note != null ? input.note : current.note,
      request_url: input.requestUrl || current.request_url,
      api_key: input.apiKey || current.api_key,
      model_name: input.modelName != null ? input.modelName : current.model_name,
      updated_at: nowIso(),
    };
    if (!normalizeChatUrl(next.request_url)) return sendError(reply, 400, "INVALID_INPUT", messages.url);
    db.prepare(
      `UPDATE summary_api_keys
       SET provider = ?, note = ?, request_url = ?, api_key = ?, model_name = ?, updated_at = ?
       WHERE id = ? AND user_id = ?`
    ).run(next.provider, next.note, next.request_url, next.api_key, next.model_name, next.updated_at, current.id, account.id);
    return { item: toPublicKey(findKey(db, account.id, current.id)) };
  });

  app.delete("/api/v1/summary/keys/:id", { logLevel: "warn" }, async (request, reply) => {
    const account = await requireAccount(request, reply);
    if (!account) return;
    const current = findKey(db, account.id, request.params && request.params.id);
    if (!current) return sendError(reply, 404, "NOT_FOUND", messages.notFound);
    db.prepare("DELETE FROM summary_api_keys WHERE id = ? AND user_id = ?").run(current.id, account.id);
    const settings = getSettings(db, account.id);
    if (settings.selectedKeyId === current.id) saveSettings(db, account.id, { enabled: settings.enabled, selectedKeyId: null });
    return reply.status(204).send();
  });

  app.post("/api/v1/summary/keys/:id/reveal", { logLevel: "warn" }, async (request, reply) => {
    const account = await requireAccount(request, reply);
    if (!account) return;
    const current = findKey(db, account.id, request.params && request.params.id);
    if (!current) return sendError(reply, 404, "NOT_FOUND", messages.notFound);
    return { apiKey: current.api_key };
  });

  app.get("/api/v1/summary/call-log", async (request, reply) => {
    const account = await requireAccount(request, reply);
    if (!account) return;
    const since = request.query && typeof request.query.since === "string" ? request.query.since.slice(0, 40) : "";
    const rows = since
      ? db.prepare(
        `SELECT id, request_id, kind, reason, outcome, provider, created_at
         FROM summary_call_log WHERE user_id = ? AND created_at >= ? ORDER BY id DESC LIMIT 200`
      ).all(account.id, since)
      : db.prepare(
        `SELECT id, request_id, kind, reason, outcome, provider, created_at
         FROM summary_call_log WHERE user_id = ? ORDER BY id DESC LIMIT 200`
      ).all(account.id);
    const counts = since
      ? db.prepare(
        `SELECT
           SUM(CASE WHEN kind = 'call' THEN 1 ELSE 0 END) AS outbound,
           SUM(CASE WHEN kind = 'no_call' THEN 1 ELSE 0 END) AS no_call
         FROM summary_call_log WHERE user_id = ? AND created_at >= ?`
      ).get(account.id, since)
      : db.prepare(
        `SELECT
           SUM(CASE WHEN kind = 'call' THEN 1 ELSE 0 END) AS outbound,
           SUM(CASE WHEN kind = 'no_call' THEN 1 ELSE 0 END) AS no_call
         FROM summary_call_log WHERE user_id = ?`
      ).get(account.id);
    return {
      outboundCount: Number(counts && counts.outbound) || 0,
      noCallCount: Number(counts && counts.no_call) || 0,
      entries: rows.map((row) => ({
        id: row.id,
        requestId: row.request_id,
        kind: row.kind,
        reason: row.reason,
        outcome: row.outcome,
        provider: row.provider,
        createdAt: row.created_at,
      })),
    };
  });

  async function summaryHandler(request, reply) {
    const account = await requireAccount(request, reply);
    if (!account) return;
    const requestId = request.params && request.params.requestId;
    if (typeof requestId !== "string" || !ID_PATTERN.test(requestId)) return sendError(reply, 400, "INVALID_INPUT", messages.request);
    const retry = Boolean(request.body && request.body.retry === true);
    const result = summarize(account.id, requestId, retry);
    if (result.missing) return sendError(reply, 404, "NOT_FOUND", messages.request);
    return result;
  }

  app.post("/api/v1/relay/requests/:requestId/summary", summaryHandler);
  app.get("/api/v1/relay/requests/:requestId/summary", summaryHandler);
}

module.exports = {
  registerSummary,
  PROVIDER_URLS,
  maskSecret,
  normalizeChatUrl,
  readModelText,
  resolveFixture,
};
