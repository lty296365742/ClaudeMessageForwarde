const { app, BrowserWindow, ipcMain } = require("electron");
const { discoverConsoles, listLiveWindows } = require("./discovery.cjs");
const { installPermissionRequestHook } = require("./register-hook.cjs");
const { readCcSwitchOnce } = require("./cc-switch-import.cjs");
const { loadOrCreateComputerId, localDiscoveryPins } = require("./computer.cjs");
const fs = require("node:fs");
const http = require("node:http");
const https = require("node:https");
const os = require("node:os");
const path = require("node:path");
const { URL } = require("node:url");

const noSandbox = process.env.ELECTRON_NO_SANDBOX === "1";
if (noSandbox) {
  app.commandLine.appendSwitch("no-sandbox");
  app.commandLine.appendSwitch("disable-gpu");
}

if (process.env.CMF_USER_DATA) {
  app.setPath("userData", process.env.CMF_USER_DATA);
}

if (process.platform === "win32") {
  app.setAppUserModelId("app.claudemessageforwarde.desktop");
}

const DEFAULT_SERVER_URL = "http://116.62.231.3:8787";
const HEARTBEAT_MS = 2000;
let computerState = { computerId: "", hostname: "" };

function computerFiles() {
  const files = [path.join(app.getPath("userData"), "computer.json")];
  const appData = process.env.APPDATA;
  if (appData) {
    files.push(path.join(appData, "ClaudeMessageForwarde", "computer.json"));
    files.push(path.join(appData, "@cmf", "desktop", "computer.json"));
  }
  const unique = [];
  const seen = new Set();
  for (const file of files) {
    const key = path.normalize(file).toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(file);
  }
  return unique;
}

function ensureComputer() {
  const hostname = os.hostname();
  const computerId = loadOrCreateComputerId(computerFiles(), hostname);
  computerState = { computerId, hostname };
  return computerState;
}

function computerStatusFields() {
  if (!computerState.computerId) ensureComputer();
  return {
    computerId: computerState.computerId,
    hostname: computerState.hostname,
  };
}

function sessionPath() {
  return path.join(app.getPath("userData"), "session.json");
}

function readSession() {
  try {
    const parsed = JSON.parse(fs.readFileSync(sessionPath(), "utf8"));
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function writeSessionFile(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const temporary = `${file}.tmp`;
  fs.writeFileSync(temporary, JSON.stringify(data));
  fs.renameSync(temporary, file);
}

function sessionMirrorPaths() {
  const appData = process.env.APPDATA;
  if (!appData) return [];
  return [
    path.join(appData, "ClaudeMessageForwarde", "session.json"),
    path.join(appData, "@cmf", "desktop", "session.json"),
  ];
}

function writeSession(data) {
  const primary = sessionPath();
  writeSessionFile(primary, data);
  const seen = new Set([path.normalize(primary).toLowerCase()]);
  for (const extra of sessionMirrorPaths()) {
    const key = path.normalize(extra).toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    try {
      writeSessionFile(extra, data);
    } catch {
      // An old session location must not block login or logout.
    }
  }
}

function publicSession(data) {
  const session = {};
  if (typeof data.token === "string") session.token = data.token;
  if (typeof data.serverUrl === "string") session.serverUrl = data.serverUrl;
  return session;
}

function settingsPath() {
  return path.join(app.getPath("userData"), "settings.json");
}

function clampScanIntervalSeconds(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return 5;
  return Math.min(600, Math.max(1, Math.round(n)));
}

function normalizeSettings(raw) {
  const data = raw && typeof raw === "object" ? raw : {};
  return {
    associationMode: data.associationMode === "auto" ? "auto" : "manual",
    scanIntervalSeconds: clampScanIntervalSeconds(data.scanIntervalSeconds),
  };
}

function readSettings() {
  try {
    return normalizeSettings(JSON.parse(fs.readFileSync(settingsPath(), "utf8")));
  } catch {
    return normalizeSettings({});
  }
}

function writeSettings(partial) {
  const current = readSettings();
  const next = normalizeSettings({
    associationMode: partial && partial.associationMode !== undefined ? partial.associationMode : current.associationMode,
    scanIntervalSeconds: partial && partial.scanIntervalSeconds !== undefined ? partial.scanIntervalSeconds : current.scanIntervalSeconds,
  });
  const file = settingsPath();
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const temporary = `${file}.tmp`;
  fs.writeFileSync(temporary, JSON.stringify(next));
  fs.renameSync(temporary, file);
  return next;
}

function normalizeServerUrl(url) {
  if (typeof url === "string") {
    const trimmed = url.trim();
    if (/^https?:\/\//i.test(trimmed)) return trimmed.replace(/\/$/, "");
  }
  return DEFAULT_SERVER_URL;
}

function postJson(serverUrl, pathname, token, body) {
  return new Promise((resolve, reject) => {
    let target;
    try {
      const base = serverUrl.endsWith("/") ? serverUrl : `${serverUrl}/`;
      target = new URL(pathname.replace(/^\//, ""), base);
    } catch (error) {
      reject(error);
      return;
    }
    const data = Buffer.from(JSON.stringify(body));
    const lib = target.protocol === "https:" ? https : http;
    const req = lib.request(
      {
        protocol: target.protocol,
        hostname: target.hostname,
        port: target.port || (target.protocol === "https:" ? 443 : 80),
        path: `${target.pathname}${target.search}`,
        method: "POST",
        headers: {
          "content-type": "application/json",
          "content-length": data.length,
          ...(token ? { authorization: `Bearer ${token}` } : {}),
        },
      },
      (res) => {
        res.resume();
        if (res.statusCode && res.statusCode >= 200 && res.statusCode < 300) resolve();
        else reject(new Error(`status ${res.statusCode}`));
      },
    );
    req.on("error", reject);
    req.setTimeout(4000, () => {
      req.destroy(new Error("timeout"));
    });
    req.end(data);
  });
}

function getJson(serverUrl, pathname, token) {
  return new Promise((resolve, reject) => {
    let target;
    try {
      const base = serverUrl.endsWith("/") ? serverUrl : `${serverUrl}/`;
      target = new URL(pathname.replace(/^\//, ""), base);
    } catch (error) {
      reject(error);
      return;
    }
    const lib = target.protocol === "https:" ? https : http;
    const req = lib.request(
      {
        protocol: target.protocol,
        hostname: target.hostname,
        port: target.port || (target.protocol === "https:" ? 443 : 80),
        path: `${target.pathname}${target.search}`,
        method: "GET",
        headers: {
          ...(token ? { authorization: `Bearer ${token}` } : {}),
        },
      },
      (res) => {
        const chunks = [];
        res.on("data", (chunk) => chunks.push(chunk));
        res.on("end", () => {
          const raw = Buffer.concat(chunks).toString("utf8");
          if (!res.statusCode || res.statusCode < 200 || res.statusCode >= 300) {
            reject(new Error(`status ${res.statusCode}`));
            return;
          }
          try {
            resolve(JSON.parse(raw || "{}"));
          } catch (error) {
            reject(error);
          }
        });
      },
    );
    req.on("error", reject);
    req.setTimeout(4000, () => {
      req.destroy(new Error("timeout"));
    });
    req.end();
  });
}

async function listDiscoveryPins() {
  try {
    const session = publicSession(readSession());
    if (!session.token) return [];
    const data = await getJson(normalizeServerUrl(session.serverUrl), "/api/v1/windows", session.token);
    const windows = Array.isArray(data.windows) ? data.windows : [];
    return localDiscoveryPins(windows, computerState.computerId);
  } catch {
    return [];
  }
}

let liveCache = {
  liveHwnds: [],
  livePids: [],
  observedAt: null,
  ok: false,
  error: null,
};
let heartbeatTimer = null;
let heartbeatInFlight = false;
let quittingAfterOffline = false;

async function refreshLiveWindows() {
  try {
    const result = await listLiveWindows();
    liveCache = {
      liveHwnds: result.liveHwnds ?? [],
      livePids: result.livePids ?? [],
      observedAt: new Date().toISOString(),
      ok: true,
      error: null,
    };
    return liveCache;
  } catch (error) {
    liveCache = {
      ...liveCache,
      ok: false,
      error: error && error.message ? error.message : "live window query failed",
    };
    return liveCache;
  }
}

async function postDesktopStatus(session, body) {
  const token = session && session.token;
  if (!token) return;
  await postJson(normalizeServerUrl(session.serverUrl), "/api/v1/windows/status", token, body);
}

async function sendHeartbeat(online) {
  const session = publicSession(readSession());
  if (!session.token) return;
  if (online === false) {
    await postDesktopStatus(session, { online: false, liveHwnds: [], livePids: [], ...computerStatusFields() });
    return;
  }
  const live = await refreshLiveWindows();
  if (!live.ok) return;
  await postDesktopStatus(session, {
    online: true,
    liveHwnds: live.liveHwnds,
    livePids: live.livePids,
    observedAt: live.observedAt,
    ...computerStatusFields(),
  });
}

function stopHeartbeatTimer() {
  if (heartbeatTimer) {
    clearInterval(heartbeatTimer);
    heartbeatTimer = null;
  }
}

function startHeartbeat() {
  stopHeartbeatTimer();
  const tick = async () => {
    if (heartbeatInFlight) return;
    const session = publicSession(readSession());
    if (!session.token) return;
    heartbeatInFlight = true;
    try {
      await sendHeartbeat(true);
    } catch {
      // Keep the last successful liveCache; the API will go gray after the stale window.
    } finally {
      heartbeatInFlight = false;
    }
  };
  tick();
  heartbeatTimer = setInterval(tick, HEARTBEAT_MS);
  if (typeof heartbeatTimer.unref === "function") heartbeatTimer.unref();
}

async function stopHeartbeatAndOffline() {
  stopHeartbeatTimer();
  try {
    await sendHeartbeat(false);
  } catch {
    // Best-effort offline signal; staleness on the API is the fallback.
  }
}

function createWindow() {
  // Binding cut 2026-12-02 (13:00): outer OS window is 400x800 including the
  // in-app title bar. frame is false so there is no extra native caption;
  // useContentSize is false so width/height are the window metrics, not
  // content-plus-frame.
  const win = new BrowserWindow({
    width: 400,
    height: 800,
    minWidth: 400,
    minHeight: 640,
    useContentSize: false,
    x: process.env.CMF_WINDOW_X ? Number(process.env.CMF_WINDOW_X) : undefined,
    y: process.env.CMF_WINDOW_Y ? Number(process.env.CMF_WINDOW_Y) : undefined,
    show: false,
    title: "ClaudeMessageForwarde",
    backgroundColor: "#FAF9F5",
    autoHideMenuBar: true,
    frame: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: !noSandbox,
    },
  });

  win.once("ready-to-show", () => win.show());

  const devUrl = process.env.CMF_RENDERER_URL;
  if (devUrl) win.loadURL(devUrl);
  else win.loadFile(path.join(__dirname, "../dist/index.html"));

  return win;
}

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    const win = BrowserWindow.getAllWindows()[0];
    if (!win) return;
    if (win.isMinimized()) win.restore();
    win.focus();
  });

  app.whenReady().then(() => {
    ensureComputer();
    ipcMain.on("computer:get", (event) => {
      event.returnValue = computerState.computerId ? computerState : ensureComputer();
    });
    const win = createWindow();

    ipcMain.handle("session:get", () => publicSession(readSession()));
    ipcMain.handle("session:set", (_event, partial) => {
      const current = readSession();
      const next = publicSession(current);
      if (partial && typeof partial.token === "string" && partial.token.length < 8000) {
        next.token = partial.token;
      }
      if (partial && typeof partial.serverUrl === "string" && partial.serverUrl.length < 500) {
        next.serverUrl = partial.serverUrl;
      }
      writeSession(next);
      if (next.token) startHeartbeat();
      else void stopHeartbeatAndOffline();
      return next;
    });
    ipcMain.handle("session:clear-token", async () => {
      await stopHeartbeatAndOffline();
      const current = publicSession(readSession());
      const next = {};
      if (current.serverUrl) next.serverUrl = current.serverUrl;
      writeSession(next);
      return next;
    });
    ipcMain.handle("settings:get", () => readSettings());
    ipcMain.handle("settings:set", (_event, partial) => writeSettings(partial || {}));
    ipcMain.handle("consoles:discover", async () => {
      const pins = await listDiscoveryPins();
      return discoverConsoles(pins);
    });
    ipcMain.handle("windows:live-status", async () => {
      if (!liveCache.observedAt) await refreshLiveWindows();
      return liveCache;
    });
    ipcMain.handle("hook:install", () => installPermissionRequestHook());
    // Optional one-shot import. Do not read cc-switch when the window or approval sheet opens.
    ipcMain.handle("cc-switch:import-once", () => readCcSwitchOnce());
    ipcMain.handle("window:minimize", () => win.minimize());
    ipcMain.handle("window:maximize", () => {
      if (win.isMaximized()) win.unmaximize();
      else win.maximize();
    });
    ipcMain.handle("window:close", () => win.close());

    if (publicSession(readSession()).token) {
      try {
        writeSession(publicSession(readSession()));
      } catch {
        // Keep the live userData session even if the legacy path cannot be updated.
      }
      startHeartbeat();
    }

    app.on("activate", () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });

  app.on("before-quit", (event) => {
    if (quittingAfterOffline) return;
    const session = publicSession(readSession());
    if (!session.token) {
      stopHeartbeatTimer();
      return;
    }
    event.preventDefault();
    quittingAfterOffline = true;
    stopHeartbeatAndOffline().finally(() => {
      app.quit();
    });
  });

  app.on("window-all-closed", () => {
    app.quit();
  });
}
