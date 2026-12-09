"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const { expiredTargets, expiredClearMessage, nothingToClear } = require("./cmf-clear-expired.js");

test("expired session targets are associated gray rows only", () => {
  const rows = [
    { windowId: "open-1", windowStatus: "open", label: "开着" },
    { windowId: "closed-1", windowStatus: "closed", label: "已关闭" },
    { windowId: "gray-1", windowStatus: "unknown", label: "灰色" },
    { windowId: "gray-2", label: "缺省灰色" },
    { windowId: null, windowStatus: "unknown", label: "尚未关联到本机窗口" },
    { windowStatus: "unknown", detail: "尚未关联到本机窗口" },
  ];
  assert.deepEqual(expiredTargets(rows).map((row) => row.windowId), ["gray-1", "gray-2"]);
  assert.deepEqual(expiredTargets(null), []);
});

test("clear confirmation counts rows and warns when desktop status is stale", () => {
  const fresh = expiredClearMessage(2, true);
  assert.equal(fresh, "确定清空 2 条过期会话？这只取消关联，不会批准或拒绝正在等待的审批。");
  assert.equal(fresh.includes("仍开着的窗口"), false);
  const stale = expiredClearMessage(3, false);
  assert.match(stale, /^确定清空 3 条过期会话？这只取消关联，不会批准或拒绝正在等待的审批。/);
  assert.match(stale, /桌面窗口状态没有及时到达这台服务器，这些灰色会话里可能包含仍开着的窗口。/);
  assert.equal(nothingToClear, "没有可清空的过期会话。");
});

test("web list header exposes 清空过期会话 and desktop does not", () => {
  const root = path.resolve(__dirname, "../..");
  const page = fs.readFileSync(path.join(root, "web/web/_next/static/chunks/app/page-505a9135fa2f4721.js"), "utf8");
  const html = fs.readFileSync(path.join(root, "web/web/index.html"), "utf8");
  const css = fs.readFileSync(path.join(root, "web/web/_next/static/css/ea3757cd7e55acff.css"), "utf8");
  const desktop = fs.readFileSync(path.join(root, "desktop/dist/assets/index-BjCFtX0Y.js"), "utf8");
  assert.equal(html.includes('src="/cmf-clear-expired.js"'), true);
  assert.match(page, /data-testid":"clear-expired-sessions"/);
  assert.match(page, /children:"清空过期会话"/);
  assert.match(page, /setPresenceFresh\(!!\(t\.desktopPresence&&t\.desktopPresence\.fresh\)\)/);
  assert.match(page, /api\.expiredTargets\(j\)/);
  assert.match(page, /api\.expiredClearMessage\(targets\.length,presenceFresh\)/);
  assert.match(page, /\/api\/v1\/windows\/"\.concat\(encodeURIComponent\(row\.windowId\)\),\{token:r,method:"DELETE"\}/);
  assert.match(page, /确定删除「"\.concat\(t,"」？这只取消关联，不会批准或拒绝正在等待的审批。/);
  assert.match(css, /\.cmf-window-list-head\{display:flex;align-items:center;justify-content:space-between/);
  assert.equal(desktop.includes("清空过期会话"), false);
  assert.equal(desktop.includes("clear-expired-sessions"), false);
});
