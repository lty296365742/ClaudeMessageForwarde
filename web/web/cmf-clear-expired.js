(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root && root.window === root) root.CmfClearExpired = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const nothingToClear = "没有可清空的过期会话。";

  function expiredTargets(rows) {
    return (Array.isArray(rows) ? rows : []).filter((row) => {
      if (!row || !row.windowId) return false;
      return (row.windowStatus || "unknown") === "unknown";
    });
  }

  function expiredClearMessage(count, fresh) {
    const lines = [`确定清空 ${count} 条过期会话？这只取消关联，不会批准或拒绝正在等待的审批。`];
    if (!fresh) lines.push("桌面窗口状态没有及时到达这台服务器，这些灰色会话里可能包含仍开着的窗口。");
    return lines.join("\n");
  }

  return { nothingToClear, expiredTargets, expiredClearMessage };
});
