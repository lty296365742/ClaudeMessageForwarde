"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const { HOOK_SOURCE } = require("./register-hook.cjs");
const { loadOrCreateComputerId, localDiscoveryPins, readComputerId } = require("./computer.cjs");

const root = path.resolve(__dirname, "../..");

test("install id is stable and discovery pins stay on this computer", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "cmf-computer-"));
  const files = [path.join(dir, "user", "computer.json"), path.join(dir, "mirror", "computer.json")];
  const first = loadOrCreateComputerId(files, "DESKTOP-A");
  const second = loadOrCreateComputerId(files, "DESKTOP-A");
  assert.equal(first, second);
  assert.equal(readComputerId(files[0]), first);
  assert.equal(readComputerId(files[1]), first);
  assert.equal(JSON.parse(fs.readFileSync(files[0], "utf8")).hostname, "DESKTOP-A");

  const windows = [
    { computerId: first, hostHwnd: 10, pid: 1, claudePid: 2 },
    { computerId: "other-computer-id-0002", hostHwnd: 10, pid: 1, claudePid: 2 },
    { computerId: null, hostHwnd: 10, pid: 1, claudePid: 2 },
    { computerId: first, hostHwnd: null, pid: 9, claudePid: 8 },
  ];
  assert.deepEqual(localDiscoveryPins(windows, first), [{ hwnd: 10, pid: 1, claudePid: 2 }]);
  assert.deepEqual(localDiscoveryPins(windows, ""), []);
  fs.rmSync(dir, { recursive: true, force: true });
});

test("desktop and web keep this computer's list, names, Aliyun default, and spacing", () => {
  const main = fs.readFileSync(path.join(root, "desktop/electron/main.cjs"), "utf8");
  const preload = fs.readFileSync(path.join(root, "desktop/electron/preload.cjs"), "utf8");
  const desktop = fs.readFileSync(path.join(root, "desktop/dist/assets/index-BjCFtX0Y.js"), "utf8");
  const css = fs.readFileSync(path.join(root, "desktop/dist/assets/index-CGPOEEfI.css"), "utf8");
  const summary = fs.readFileSync(path.join(root, "desktop/dist/cmf-summary.js"), "utf8");
  const page = fs.readFileSync(path.join(root, "web/web/_next/static/chunks/app/page-505a9135fa2f4721.js"), "utf8");
  const config = fs.readFileSync(path.join(root, "web/web/cmf-config.json"), "utf8");
  const hook = fs.readFileSync(path.join(root, "hooks/cmf-permission-request.ps1"), "utf8");

  assert.match(main, /const DEFAULT_SERVER_URL = "http:\/\/116\.62\.231\.3:8787"/);
  assert.match(main, /localDiscoveryPins\(windows, computerState\.computerId\)/);
  assert.match(main, /computerId: computerState\.computerId/);
  assert.match(preload, /computerId:/);
  assert.match(desktop, /\/api\/v1\/windows\?computerId=/);
  assert.match(desktop, /function cmfComputerBody/);
  assert.match(desktop, /g\.computerBound && g\.computerId !== localId/);
  assert.equal(desktop.includes("清空过期会话"), false);
  assert.match(css, /\.cmf-workspace>section\[data-testid="window-list"\] \.cmf-session-list\{flex:1 1 auto;min-height:0;/);
  assert.equal(css.includes("min-height:304px"), false);
  assert.match(summary, /\.cmf-summary-slot\{display:flex;flex-direction:column;flex:0 0 auto;min-width:0;min-height:auto\}/);
  assert.match(page, /data-computer-name/);
  assert.match(page, /未标明电脑/);
  assert.match(page, /children:"清空过期会话"/);
  assert.equal(page.includes("改备注"), false);
  assert.equal(page.includes("computer-rename"), false);
  assert.match(config, /116\.62\.231\.3:8787/);
  assert.match(hook, /computer\.json/);
  assert.match(hook, /\$body\.computerId = \$computerId/);
  assert.match(HOOK_SOURCE, /computer\.json/);
  assert.match(HOOK_SOURCE, /\$body\.computerId = \$computerId/);
});
