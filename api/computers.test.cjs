"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const { buildApp } = require("./server.cjs");

const COMPUTER_A = "aaaaaaaa-bbbb-cccc-dddd-eeeeeeee1111";
const COMPUTER_B = "bbbbbbbb-bbbb-cccc-dddd-eeeeeeee2222";

function auth(token, payload) {
  const headers = { authorization: `Bearer ${token}` };
  if (payload !== undefined) headers["content-type"] = "application/json";
  return { headers, payload: payload === undefined ? undefined : JSON.stringify(payload) };
}

async function createApp(extra = {}) {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "cmf-computers-"));
  const built = await buildApp({
    env: "test",
    dataDir,
    jwtSecret: "test-secret-test-secret-test",
    bcryptCost: 4,
    logger: false,
    testRelayWaitMs: 8000,
    host: "127.0.0.1",
    port: 0,
    ...extra,
  });
  return { ...built, dataDir };
}

async function register(app, username = "twopc") {
  const response = await app.inject({
    method: "POST",
    url: "/api/v1/auth/register",
    ...auth("", { username, displayName: "测试", password: "password1" }),
  });
  assert.equal(response.statusCode, 201, response.body);
  return response.json();
}

function windowBody(extra = {}) {
  const pid = extra.pid ?? extra.hostPid ?? 100;
  return {
    shell: "powershell",
    pid,
    label: extra.label ?? `窗口 ${pid}`,
    hostKind: extra.hostKind ?? "windowsterminal",
    hostPid: extra.hostPid ?? pid,
    ...extra,
  };
}

async function associate(app, token, body) {
  const response = await app.inject({
    method: "POST",
    url: "/api/v1/windows",
    ...auth(token, body),
  });
  return response;
}

async function listWindows(app, token, query = "") {
  const response = await app.inject({
    method: "GET",
    url: `/api/v1/windows${query}`,
    ...auth(token),
  });
  assert.equal(response.statusCode, 200, response.body);
  return response.json();
}

async function reportStatus(app, token, body) {
  const response = await app.inject({
    method: "POST",
    url: "/api/v1/windows/status",
    ...auth(token, body),
  });
  assert.equal(response.statusCode, 200, response.body);
  return response.json();
}

function byComputer(body, computerId) {
  return body.windows.find((row) => row.computerId === computerId);
}

async function closeAll(app, dataDir, relay) {
  if (app) await app.close();
  if (relay) await relay.catch(() => {});
  fs.rmSync(dataDir, { recursive: true, force: true });
}

test("two logins stay valid at the same time", async () => {
  const { app, dataDir } = await createApp();
  try {
    const first = await register(app, "bothlogin");
    const second = await app.inject({
      method: "POST",
      url: "/api/v1/auth/login",
      ...auth("", { username: "bothlogin", password: "password1" }),
    });
    assert.equal(second.statusCode, 200, second.body);
    const again = second.json();
    const mine = await app.inject({ method: "GET", url: "/api/v1/me", ...auth(first.token) });
    const theirs = await app.inject({ method: "GET", url: "/api/v1/me", ...auth(again.token) });
    assert.equal(mine.statusCode, 200, mine.body);
    assert.equal(theirs.statusCode, 200, theirs.body);
  } finally {
    await closeAll(app, dataDir);
  }
});

test("same hwnd or pid on two computers does not overwrite, and names follow the hostname rule", async () => {
  const { app, dataDir } = await createApp();
  try {
    const { token } = await register(app, "collide");
    const first = await associate(app, token, windowBody({
      computerId: COMPUTER_A,
      hostname: "OFFICE",
      hostHwnd: 555,
      pid: 11,
      hostPid: 11,
      label: "甲的窗口",
    }));
    assert.equal(first.statusCode, 201, first.body);
    const firstId = first.json().window.id;
    const second = await associate(app, token, windowBody({
      computerId: COMPUTER_B,
      hostname: "OFFICE",
      hostHwnd: 555,
      pid: 11,
      hostPid: 11,
      label: "乙的窗口",
    }));
    assert.equal(second.statusCode, 201, second.body);
    assert.notEqual(second.json().window.id, firstId);

    const pidOnlyA = await associate(app, token, windowBody({
      computerId: COMPUTER_A,
      hostname: "OFFICE",
      hostKind: "console",
      hostHwnd: null,
      hostPid: 777,
      pid: 777,
      label: "甲的进程",
    }));
    assert.equal(pidOnlyA.statusCode, 201, pidOnlyA.body);
    const pidOnlyB = await associate(app, token, windowBody({
      computerId: COMPUTER_B,
      hostname: "OFFICE",
      hostKind: "console",
      hostHwnd: null,
      hostPid: 777,
      pid: 777,
      label: "乙的进程",
    }));
    assert.equal(pidOnlyB.statusCode, 201, pidOnlyB.body);

    const listed = await listWindows(app, token);
    const hwndRows = listed.windows.filter((row) => row.hostHwnd === 555);
    assert.equal(hwndRows.length, 2);
    const kept = hwndRows.find((row) => row.id === firstId);
    assert.equal(kept.computerId, COMPUTER_A);
    assert.equal(kept.label, "甲的窗口");
    assert.equal(kept.computerName, "OFFICE 1111");
    assert.equal(hwndRows.find((row) => row.computerId === COMPUTER_B).computerName, "OFFICE 2222");
    assert.equal(hwndRows.find((row) => row.computerId === COMPUTER_B).label, "乙的窗口");

    const pidRows = listed.windows.filter((row) => row.hostHwnd == null && row.hostPid === 777);
    assert.equal(pidRows.length, 2);
    assert.deepEqual(pidRows.map((row) => row.computerId).sort(), [COMPUTER_A, COMPUTER_B]);

    await reportStatus(app, token, { computerId: COMPUTER_A, hostname: "DESKTOP-A", online: true, liveHwnds: [555], livePids: [777] });
    await reportStatus(app, token, { computerId: COMPUTER_B, hostname: "DESKTOP-B", online: true, liveHwnds: [555], livePids: [777] });
    const named = await listWindows(app, token);
    assert.equal(byComputer(named, COMPUTER_A).computerName, "DESKTOP-A");
    assert.equal(named.windows.find((row) => row.computerId === COMPUTER_B && row.hostHwnd === 555).computerName, "DESKTOP-B");
    assert.equal(named.desktopPresence.fresh, true);
    assert.equal(byComputer(named, COMPUTER_A).windowStatus, "open");
    assert.equal(named.windows.find((row) => row.computerId === COMPUTER_B && row.hostHwnd === 555).windowStatus, "open");
  } finally {
    await closeAll(app, dataDir);
  }
});

test("one computer going offline or stale does not close the other or release its pending", async () => {
  const { app, dataDir } = await createApp({ testDesktopStaleMs: 40 });
  let relayA;
  let relayB;
  try {
    const { token } = await register(app, "offline");
    const windowA = await associate(app, token, windowBody({
      computerId: COMPUTER_A,
      hostname: "DESKTOP-A",
      hostHwnd: 42,
      sessionId: "sessionA",
      label: "甲开着",
    }));
    assert.equal(windowA.statusCode, 201, windowA.body);
    const windowB = await associate(app, token, windowBody({
      computerId: COMPUTER_B,
      hostname: "DESKTOP-B",
      hostHwnd: 42,
      sessionId: "sessionB",
      pid: 200,
      hostPid: 200,
      label: "乙开着",
    }));
    assert.equal(windowB.statusCode, 201, windowB.body);
    const closedB = await associate(app, token, windowBody({
      computerId: COMPUTER_B,
      hostname: "DESKTOP-B",
      hostHwnd: 43,
      sessionId: "sessionBClosed",
      pid: 201,
      hostPid: 201,
      label: "乙已关",
    }));
    assert.equal(closedB.statusCode, 201, closedB.body);

    await reportStatus(app, token, { computerId: COMPUTER_A, hostname: "DESKTOP-A", online: true, liveHwnds: [42] });
    await reportStatus(app, token, { computerId: COMPUTER_B, hostname: "DESKTOP-B", online: true, liveHwnds: [42] });

    relayA = app.inject({
      method: "POST",
      url: "/api/v1/relay/requests",
      ...auth(token, {
        requestId: "reqOfflineA",
        sessionId: "sessionA",
        toolName: "Read",
        toolInput: { file_path: "C:/a.txt" },
        computerId: COMPUTER_A,
        claudePid: 501,
        pid: 100,
        hostKind: "windowsterminal",
        hostPid: 100,
        hostHwnd: 42,
      }),
    });
    relayB = app.inject({
      method: "POST",
      url: "/api/v1/relay/requests",
      ...auth(token, {
        requestId: "reqOfflineBClosed",
        sessionId: "sessionBClosed",
        toolName: "Read",
        toolInput: { file_path: "C:/b.txt" },
        computerId: COMPUTER_B,
        claudePid: 502,
        pid: 201,
        hostKind: "windowsterminal",
        hostPid: 201,
        hostHwnd: 43,
      }),
    });
    await new Promise((resolve) => setTimeout(resolve, 30));
    let pending = await app.inject({ method: "GET", url: "/api/v1/relay/pending", ...auth(token) });
    assert.equal(pending.json().requests.some((row) => row.requestId === "reqOfflineA"), true);

    const logout = await reportStatus(app, token, { computerId: COMPUTER_A, hostname: "DESKTOP-A", online: false, liveHwnds: [], livePids: [] });
    assert.equal(logout.fresh, false);
    let listed = await listWindows(app, token);
    assert.equal(listed.windows.find((row) => row.sessionId === "sessionA").windowStatus, "unknown");
    assert.equal(listed.windows.find((row) => row.sessionId === "sessionB").windowStatus, "open");
    assert.equal(listed.windows.find((row) => row.sessionId === "sessionBClosed").windowStatus, "closed");
    pending = await app.inject({ method: "GET", url: "/api/v1/relay/pending", ...auth(token) });
    assert.equal(pending.json().requests.some((row) => row.requestId === "reqOfflineA"), true);
    assert.equal(pending.json().requests.some((row) => row.requestId === "reqOfflineBClosed"), false);

    await reportStatus(app, token, { computerId: COMPUTER_A, hostname: "DESKTOP-A", online: true, liveHwnds: [42] });
    await new Promise((resolve) => setTimeout(resolve, 50));
    await reportStatus(app, token, { computerId: COMPUTER_B, hostname: "DESKTOP-B", online: true, liveHwnds: [42] });
    listed = await listWindows(app, token);
    assert.equal(listed.windows.find((row) => row.sessionId === "sessionA").windowStatus, "unknown");
    assert.equal(listed.windows.find((row) => row.sessionId === "sessionB").windowStatus, "open");
    assert.equal(listed.windows.find((row) => row.sessionId === "sessionBClosed").windowStatus, "closed");
    pending = await app.inject({ method: "GET", url: "/api/v1/relay/pending", ...auth(token) });
    assert.equal(pending.json().requests.some((row) => row.requestId === "reqOfflineA"), true);
  } finally {
    await closeAll(app, dataDir, Promise.all([relayA, relayB].filter(Boolean)));
  }
});

test("approval binds only inside the reporting computer", async () => {
  const { app, dataDir } = await createApp();
  let relay;
  let ambiguous;
  try {
    const { token } = await register(app, "approve");
    const sharedPid = 4242;
    await associate(app, token, windowBody({
      computerId: COMPUTER_A,
      hostname: "DESKTOP-A",
      hostHwnd: 70,
      pid: sharedPid,
      hostPid: sharedPid,
      claudePid: 9100,
      label: "甲",
    }));
    await associate(app, token, windowBody({
      computerId: COMPUTER_B,
      hostname: "DESKTOP-B",
      hostHwnd: 71,
      pid: sharedPid,
      hostPid: sharedPid,
      claudePid: 9100,
      label: "乙",
    }));
    await associate(app, token, windowBody({
      computerId: COMPUTER_A,
      hostname: "DESKTOP-A",
      hostHwnd: 72,
      pid: 4243,
      hostPid: 4243,
      claudePid: 9100,
      label: "甲的另一条",
    }));

    ambiguous = app.inject({
      method: "POST",
      url: "/api/v1/relay/requests",
      ...auth(token, {
        requestId: "reqAmbiguous",
        sessionId: "sessionAmbiguous",
        toolName: "Read",
        toolInput: { file_path: "C:/amb.txt" },
        computerId: COMPUTER_A,
        claudePid: 9100,
        pid: sharedPid,
        hostKind: "windowsterminal",
        hostPid: sharedPid,
      }),
    });
    await new Promise((resolve) => setTimeout(resolve, 40));
    let listed = await listWindows(app, token);
    assert.equal(listed.windows.every((row) => row.sessionId == null), true);
    let pending = await app.inject({ method: "GET", url: "/api/v1/relay/pending", ...auth(token) });
    const ambiguousRow = pending.json().requests.find((row) => row.requestId === "reqAmbiguous");
    assert.equal(ambiguousRow.computerBound, false);
    assert.equal(ambiguousRow.computerId, null);

    const removed = listed.windows.find((row) => row.label === "甲的另一条");
    const deleted = await app.inject({
      method: "DELETE",
      url: `/api/v1/windows/${removed.id}?computerId=${COMPUTER_A}`,
      ...auth(token),
    });
    assert.equal(deleted.statusCode, 204, deleted.body);

    relay = app.inject({
      method: "POST",
      url: "/api/v1/relay/requests",
      ...auth(token, {
        requestId: "reqBindA",
        sessionId: "sessionBindA",
        toolName: "Read",
        toolInput: { file_path: "C:/a.txt" },
        computerId: COMPUTER_A,
        hostname: "DESKTOP-A",
        claudePid: 9100,
        pid: sharedPid,
        hostKind: "windowsterminal",
        hostPid: sharedPid,
      }),
    });
    await new Promise((resolve) => setTimeout(resolve, 40));
    listed = await listWindows(app, token);
    const bound = listed.windows.find((row) => row.label === "甲");
    const other = listed.windows.find((row) => row.label === "乙");
    assert.equal(bound.sessionId, "sessionBindA");
    assert.equal(bound.computerId, COMPUTER_A);
    assert.equal(other.sessionId, null);
    assert.equal(other.computerId, COMPUTER_B);
    pending = await app.inject({ method: "GET", url: "/api/v1/relay/pending", ...auth(token) });
    const visible = pending.json().requests.find((row) => row.requestId === "reqBindA");
    assert.equal(visible.computerId, COMPUTER_A);
    assert.equal(visible.computerName, "DESKTOP-A");
    assert.equal(visible.windowId, bound.id);
    assert.equal(visible.sessionId, "sessionBindA");

    const decision = await app.inject({
      method: "POST",
      url: "/api/v1/relay/requests/reqBindA/decision",
      ...auth(token, { behavior: "allow" }),
    });
    assert.equal(decision.statusCode, 200, decision.body);
    const returned = await relay;
    assert.equal(returned.statusCode, 200, returned.body);
    assert.equal(returned.json().hookSpecificOutput.decision.behavior, "allow");
    relay = null;
  } finally {
    await closeAll(app, dataDir, Promise.all([relay, ambiguous].filter(Boolean)));
  }
});

test("delete and unlink stay on one record and one computer", async () => {
  const { app, dataDir } = await createApp();
  try {
    const { token } = await register(app, "unlink");
    const first = await associate(app, token, windowBody({
      computerId: COMPUTER_A,
      hostname: "DESKTOP-A",
      hostHwnd: 80,
      label: "甲",
    }));
    const second = await associate(app, token, windowBody({
      computerId: COMPUTER_B,
      hostname: "DESKTOP-B",
      hostHwnd: 80,
      label: "乙",
    }));
    const idA = first.json().window.id;
    const idB = second.json().window.id;
    const wrong = await app.inject({
      method: "DELETE",
      url: `/api/v1/windows/${idA}?computerId=${COMPUTER_B}`,
      ...auth(token),
    });
    assert.equal(wrong.statusCode, 409, wrong.body);
    let listed = await listWindows(app, token);
    assert.equal(listed.windows.length, 2);

    const removed = await app.inject({
      method: "DELETE",
      url: `/api/v1/windows/${idA}`,
      ...auth(token),
    });
    assert.equal(removed.statusCode, 204, removed.body);
    listed = await listWindows(app, token);
    assert.deepEqual(listed.windows.map((row) => row.id), [idB]);
    assert.equal(listed.windows[0].computerId, COMPUTER_B);

    const autoB = await associate(app, token, windowBody({
      computerId: COMPUTER_B,
      hostname: "DESKTOP-B",
      hostHwnd: 80,
      source: "auto",
      label: "乙仍然在",
    }));
    assert.equal(autoB.statusCode, 200, autoB.body);
    assert.equal(autoB.json().window.id, idB);
    const autoA = await associate(app, token, windowBody({
      computerId: COMPUTER_A,
      hostname: "DESKTOP-A",
      hostHwnd: 80,
      source: "auto",
      label: "甲不该自动回来",
    }));
    assert.equal(autoA.statusCode, 409, autoA.body);
    assert.equal(autoA.json().error.code, "ASSOCIATION_SUPPRESSED");
    listed = await listWindows(app, token);
    assert.equal(listed.windows.length, 1);
    assert.equal(listed.windows[0].computerId, COMPUTER_B);

    const manualA = await associate(app, token, windowBody({
      computerId: COMPUTER_A,
      hostname: "DESKTOP-A",
      hostHwnd: 80,
      source: "manual",
      label: "甲手动",
    }));
    assert.equal(manualA.statusCode, 201, manualA.body);
    listed = await listWindows(app, token);
    assert.equal(listed.windows.length, 2);
    const onlyA = await listWindows(app, token, `?computerId=${encodeURIComponent(COMPUTER_A)}`);
    assert.deepEqual(onlyA.windows.map((row) => row.computerId), [COMPUTER_A]);
    const onlyB = await listWindows(app, token, `?computerId=${encodeURIComponent(COMPUTER_B)}`);
    assert.deepEqual(onlyB.windows.map((row) => row.computerId), [COMPUTER_B]);
  } finally {
    await closeAll(app, dataDir);
  }
});

test("old associations stay unlabeled until the matching computer associates again", async () => {
  const { app, dataDir } = await createApp();
  try {
    const { token } = await register(app, "legacyrow");
    const created = await associate(app, token, windowBody({
      hostHwnd: 90,
      label: "升级前",
      sessionId: "sessionOld",
    }));
    assert.equal(created.statusCode, 201, created.body);
    assert.equal(created.json().window.computerId, null);
    assert.equal(created.json().window.computerName, "未标明电脑");

    await reportStatus(app, token, { computerId: COMPUTER_A, hostname: "DESKTOP-A", online: true, liveHwnds: [90] });
    await reportStatus(app, token, { computerId: COMPUTER_B, hostname: "DESKTOP-B", online: true, liveHwnds: [] });
    let listed = await listWindows(app, token);
    assert.equal(listed.windows.length, 1);
    assert.equal(listed.windows[0].computerId, null);
    assert.equal(listed.windows[0].computerName, "未标明电脑");
    assert.equal(listed.windows[0].windowStatus, "unknown");
    assert.equal(listed.windows[0].label, "升级前");

    const claimed = await associate(app, token, windowBody({
      computerId: COMPUTER_A,
      hostname: "DESKTOP-A",
      hostHwnd: 90,
      label: "升级前",
      sessionId: "sessionOld",
    }));
    assert.equal(claimed.statusCode, 200, claimed.body);
    assert.equal(claimed.json().window.id, created.json().window.id);
    assert.equal(claimed.json().window.computerId, COMPUTER_A);
    assert.equal(claimed.json().window.computerName, "DESKTOP-A");
    listed = await listWindows(app, token);
    assert.equal(listed.windows.length, 1);
    assert.equal(listed.windows.filter((row) => row.computerName === "未标明电脑").length, 0);

    const other = await associate(app, token, windowBody({
      computerId: COMPUTER_B,
      hostname: "DESKTOP-B",
      hostHwnd: 90,
      label: "乙的同号",
    }));
    assert.equal(other.statusCode, 201, other.body);
    listed = await listWindows(app, token);
    assert.equal(listed.windows.length, 2);
    assert.equal(listed.windows.find((row) => row.id === created.json().window.id).computerId, COMPUTER_A);
  } finally {
    await closeAll(app, dataDir);
  }
});

test("a client without a computer id cannot rewrite or delete an existing association", async () => {
  const { app, dataDir } = await createApp();
  let relay;
  try {
    const { token } = await register(app, "oldclient");
    const created = await associate(app, token, windowBody({
      computerId: COMPUTER_A,
      hostname: "DESKTOP-A",
      hostHwnd: 61,
      claudePid: 333,
      label: "保持不动",
      sessionId: "sessionKeep",
    }));
    assert.equal(created.statusCode, 201, created.body);
    await reportStatus(app, token, { computerId: COMPUTER_A, hostname: "DESKTOP-A", online: true, liveHwnds: [61] });
    const before = (await listWindows(app, token)).windows[0];

    const legacyWrite = await associate(app, token, windowBody({
      hostHwnd: 61,
      claudePid: 333,
      label: "旧客户端想改掉",
      sessionId: "sessionHijack",
    }));
    assert.equal(legacyWrite.statusCode, 409, legacyWrite.body);
    assert.equal(legacyWrite.json().error.code, "LEGACY_CLIENT");

    const legacyPatch = await app.inject({
      method: "PATCH",
      url: `/api/v1/windows/${before.id}`,
      ...auth(token, windowBody({ hostHwnd: 61, label: "旧补丁" })),
    });
    assert.equal(legacyPatch.statusCode, 409, legacyPatch.body);
    assert.equal(legacyPatch.json().error.code, "LEGACY_CLIENT");

    const legacyStatus = await reportStatus(app, token, { online: false, liveHwnds: [], livePids: [] });
    assert.equal(legacyStatus.ignored, true);

    relay = app.inject({
      method: "POST",
      url: "/api/v1/relay/requests",
      ...auth(token, {
        requestId: "reqOldHook",
        sessionId: "sessionHijack",
        toolName: "Read",
        toolInput: { file_path: "C:/old.txt" },
        claudePid: 333,
        pid: 100,
        hostKind: "windowsterminal",
        hostPid: 100,
        hostHwnd: 61,
      }),
    });
    await new Promise((resolve) => setTimeout(resolve, 40));

    const after = (await listWindows(app, token)).windows;
    assert.equal(after.length, 1);
    assert.equal(after[0].id, before.id);
    assert.equal(after[0].computerId, COMPUTER_A);
    assert.equal(after[0].label, "保持不动");
    assert.equal(after[0].sessionId, "sessionKeep");
    assert.equal(after[0].hostHwnd, 61);
    assert.equal(after[0].windowStatus, "open");
    const pending = await app.inject({ method: "GET", url: "/api/v1/relay/pending", ...auth(token) });
    const oldRequest = pending.json().requests.find((row) => row.requestId === "reqOldHook");
    assert.equal(oldRequest.computerBound, false);
    assert.notEqual(oldRequest.windowId, before.id);
  } finally {
    await closeAll(app, dataDir, relay);
  }
});
