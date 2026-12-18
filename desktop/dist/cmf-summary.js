(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root && root.window === root) root.CmfSummary = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const PROVIDERS = ["kimi", "qwen", "deepseek", "GLM"];
  const DEFAULT_URLS = {
    kimi: "https://api.moonshot.cn/v1/chat/completions",
    qwen: "https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions",
    deepseek: "https://api.deepseek.com/chat/completions",
    GLM: "https://open.bigmodel.cn/api/paas/v4/chat/completions",
  };
  const ctx = { serverUrl: "", token: "", desktop: false };
  const areaRefs = new Map();
  const areas = new Map();
  const revealed = new Map();
  let controlsNode = null;
  let widgets = null;
  let timer = null;
  let ticking = false;
  let editingId = null;
  let formDirty = false;
  let loadedId;
  let secretIsReal = false;
  let importState = "";
  let importText = "";
  let importing = false;
  let formError = "";
  let listSignature = "";
  const cache = { enabled: false, selectedKeyId: null, keys: [], defaults: DEFAULT_URLS };

  function shouldOfferCcSwitchImport(context, bridge) {
    return Boolean(context && context.desktop && bridge && typeof bridge.importCcSwitchOnce === "function");
  }

  function setContext(next) {
    if (!next) return;
    if (typeof next.serverUrl === "string") ctx.serverUrl = next.serverUrl;
    if (typeof next.token === "string") ctx.token = next.token;
    ctx.desktop = Boolean(next.desktop);
  }

  function controlsRef(node) {
    if (!ctx.desktop) {
      controlsNode = null;
      if (node) node.replaceChildren();
      return;
    }
    controlsNode = node || null;
    if (!node) {
      widgets = null;
      maybeStop();
      return;
    }
    ensureStyle();
    if (!node.querySelector("[data-testid='summary-mode-off']")) buildControls(node);
    widgets = node.__cmf || null;
    syncControls();
    poke();
  }

  function areaRef(requestId) {
    let ref = areaRefs.get(requestId);
    if (!ref) {
      ref = function (node) {
        if (node) {
          areas.set(requestId, node);
          ensureStyle();
          poke();
        } else if (areas.get(requestId)) {
          areas.delete(requestId);
          maybeStop();
        }
      };
      areaRefs.set(requestId, ref);
    }
    return ref;
  }

  function poke() {
    if (!timer) timer = setInterval(() => void tick(), 2000);
    if (!ticking) void tick();
  }

  function maybeStop() {
    if (!controlsNode && areas.size === 0 && timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  async function tick() {
    if (ticking || !ctx.token || !ctx.serverUrl) return;
    if (!controlsNode && areas.size === 0) return;
    ticking = true;
    try {
      const settings = await request("GET", "/api/v1/summary/settings");
      const listed = await request("GET", "/api/v1/summary/keys");
      cache.enabled = Boolean(settings && settings.enabled);
      cache.selectedKeyId = settings && settings.selectedKeyId ? settings.selectedKeyId : null;
      cache.keys = listed && Array.isArray(listed.items) ? listed.items : [];
      if (settings && settings.defaultUrls) cache.defaults = settings.defaultUrls;
      if (controlsNode && controlsNode.isConnected !== false) syncControls();
      const jobs = [...areas.entries()];
      for (const [requestId, element] of jobs) {
        if (!element || element.isConnected === false) continue;
        try {
          const summary = await request("POST", `/api/v1/relay/requests/${encodeURIComponent(requestId)}/summary`, {});
          renderArea(element, summary, requestId);
        } catch {
          renderArea(element, cache.enabled ? { enabled: true, status: "failed", failure: "摘要暂时没有取到" } : { enabled: false, status: "off" }, requestId);
        }
      }
    } catch {
      // The approval buttons stay usable when the summary service cannot be reached.
    } finally {
      ticking = false;
    }
  }

  async function request(method, pathname, body) {
    const base = String(ctx.serverUrl || "").replace(/\/+$/, "");
    const response = await fetch(`${base}${pathname}`, {
      method,
      cache: "no-store",
      headers: {
        accept: "application/json",
        ...(body !== undefined ? { "content-type": "application/json" } : {}),
        ...(ctx.token ? { authorization: `Bearer ${ctx.token}` } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    if (response.status === 204) return null;
    const raw = await response.text();
    let data = null;
    if (raw) data = JSON.parse(raw);
    if (!response.ok) {
      const message = data && data.error && data.error.message ? data.error.message : "请求没有成功";
      throw new Error(message);
    }
    return data;
  }

  function summaryLayout(text) {
    const count = String(text || "").replace(/\s/g, "").length;
    return { count, long: count >= 300 };
  }

  function summaryStamp(summary) {
    if (!summary || !summary.enabled || summary.status === "off") return "off";
    return [summary.status || "", summary.text || "", summary.failure || "", summary.hint || ""].join("\u0001");
  }

  function summaryScrollPlan(previous, summary) {
    const stamp = summaryStamp(summary);
    const text = summary && summary.enabled && summary.status === "ready" && typeof summary.text === "string" ? summary.text : "";
    const prior = previous || {};
    if (prior.stamp === stamp) return { keep: true, scrollTop: prior.scrollTop || 0, stamp, text, long: summaryLayout(text).long };
    return {
      keep: false,
      stamp,
      text,
      long: summaryLayout(text).long,
      scrollTop: prior.text === text && text ? prior.scrollTop || 0 : 0,
    };
  }

  function renderArea(element, summary, requestId) {
    if (!element) return;
    const current = element.querySelector ? element.querySelector(".cmf-summary-text") : null;
    const plan = summaryScrollPlan({
      stamp: element.dataset ? element.dataset.summaryStamp || "" : "",
      text: current ? current.textContent || "" : "",
      scrollTop: current ? current.scrollTop || 0 : 0,
    }, summary);
    if (plan.keep) return;
    if (element.dataset) element.dataset.summaryStamp = plan.stamp;
    if (!summary || !summary.enabled || summary.status === "off") {
      element.replaceChildren();
      return;
    }
    const box = document.createElement("div");
    box.className = "cmf-summary-area";
    box.setAttribute("data-testid", "summary-area");
    const label = document.createElement("p");
    label.className = "cmf-summary-label";
    label.setAttribute("data-testid", "summary-label");
    label.textContent = "中文摘要";
    box.appendChild(label);
    if (plan.text) {
      const text = document.createElement("p");
      text.className = plan.long ? "cmf-summary-text is-long" : "cmf-summary-text";
      text.setAttribute("data-testid", "summary-text");
      text.textContent = plan.text;
      box.appendChild(text);
    } else if (summary.status === "failed" || summary.failure) {
      const failure = document.createElement("p");
      failure.className = "cmf-summary-fail";
      failure.setAttribute("data-testid", "summary-failure");
      failure.textContent = "摘要生成失败";
      const retry = document.createElement("button");
      retry.type = "button";
      retry.setAttribute("data-testid", "summary-retry");
      retry.textContent = "重试";
      retry.addEventListener("click", () => {
        request("POST", `/api/v1/relay/requests/${encodeURIComponent(requestId)}/summary`, { retry: true })
          .then((next) => renderArea(element, next, requestId))
          .catch(() => renderArea(element, { enabled: true, status: "failed", failure: "摘要生成失败" }, requestId));
      });
      box.append(failure, retry);
    } else if (summary.hint) {
      const hint = document.createElement("p");
      hint.className = "cmf-summary-hint";
      hint.setAttribute("data-testid", "summary-hint");
      hint.textContent = summary.hint;
      box.appendChild(hint);
    }
    element.replaceChildren(box);
    const next = box.querySelector(".cmf-summary-text");
    if (next && plan.scrollTop) next.scrollTop = plan.scrollTop;
  }

  function buildControls(node) {
    const root = el("section", "cmf-summary-main");
    root.setAttribute("data-testid", "summary-settings");
    const title = el("h2", "cmf-section-title");
    title.textContent = "审批中文摘要";
    const track = el("div", "cmf-mode-track");
    track.setAttribute("data-testid", "summary-mode-track");
    const off = button("停用", "summary-mode-off");
    const on = button("启用", "summary-mode-on");
    off.className = "cmf-mode-opt is-selected";
    on.className = "cmf-mode-opt";
    off.addEventListener("click", () => void setEnabled(false));
    on.addEventListener("click", () => void setEnabled(true));
    track.append(off, on);
    const keyBlock = el("div", "cmf-key-block");
    keyBlock.setAttribute("data-testid", "summary-key-block");
    keyBlock.hidden = true;
    const keyLabel = el("p", "cmf-key-caption");
    keyLabel.textContent = "模型密钥";
    const line = el("div", "cmf-key-line");
    const drop = el("div", "cmf-key-drop");
    const dropBtn = button("", "summary-key-dropdown");
    dropBtn.className = "cmf-key-drop-btn";
    dropBtn.setAttribute("aria-haspopup", "listbox");
    const dropText = span("请先添加密钥");
    dropText.className = "cmf-key-drop-label is-empty";
    dropBtn.append(dropText, chevron());
    dropBtn.addEventListener("click", () => {
      if (!cache.keys.length) return;
      menu.hidden = !menu.hidden;
      dropBtn.setAttribute("aria-expanded", menu.hidden ? "false" : "true");
    });
    const menu = el("div", "cmf-key-menu");
    menu.setAttribute("data-testid", "summary-key-menu");
    menu.setAttribute("role", "listbox");
    menu.hidden = true;
    drop.append(dropBtn, menu);
    const add = iconButton("summary-key-add", plusIcon(), "添加密钥");
    const edit = iconButton("summary-key-edit", pencilIcon(), "编辑密钥");
    add.addEventListener("click", () => openModal("add"));
    edit.addEventListener("click", () => {
      const item = cache.keys.find((row) => row.id === cache.selectedKeyId);
      if (item) openModal("edit", item);
    });
    line.append(drop, add, edit);
    keyBlock.append(keyLabel, line);
    root.append(title, track, keyBlock);
    node.replaceChildren(root);
    node.__cmf = { off, on, keyBlock, drop, dropBtn, dropText, menu, add, edit };
    if (!window.__cmfSummaryPointer) {
      window.__cmfSummaryPointer = true;
      document.addEventListener("pointerdown", (event) => {
        if (!widgets || !widgets.menu || widgets.menu.hidden) return;
        if (widgets.drop && widgets.drop.contains(event.target)) return;
        widgets.menu.hidden = true;
        widgets.dropBtn.setAttribute("aria-expanded", "false");
      });
    }
    ensureLayers();
  }

  function ensureLayers() {
    if (document.getElementById("cmf-sync-overlay")) return;
    const overlay = el("div", "cmf-sync-overlay");
    overlay.id = "cmf-sync-overlay";
    overlay.setAttribute("data-testid", "summary-sync-overlay");
    overlay.hidden = true;
    const card = el("div", "cmf-sync-card");
    const spin = el("div", "cmf-sync-spin");
    spin.setAttribute("aria-hidden", "true");
    const label = el("p", "cmf-sync-label");
    label.textContent = "正在同步…";
    card.append(spin, label);
    overlay.appendChild(card);
    const toast = el("div", "cmf-toast");
    toast.id = "cmf-summary-toast";
    toast.setAttribute("data-testid", "summary-toast");
    toast.hidden = true;
    toast.setAttribute("role", "status");
    document.body.append(overlay, toast);
  }

  async function setEnabled(enabled) {
    try {
      const next = await request("PATCH", "/api/v1/summary/settings", { enabled: Boolean(enabled) });
      cache.enabled = Boolean(next && next.enabled);
      if (widgets && widgets.menu) widgets.menu.hidden = true;
      void tick();
    } catch {
      syncControls();
    }
  }

  async function chooseKey(item) {
    if (!item || !widgets) return;
    widgets.menu.hidden = true;
    if (item.id === cache.selectedKeyId) {
      syncControls();
      return;
    }
    try {
      const next = await request("PATCH", "/api/v1/summary/settings", { selectedKeyId: item.id });
      cache.selectedKeyId = next && next.selectedKeyId ? next.selectedKeyId : item.id;
      syncControls();
    } catch {
      syncControls();
    }
  }

  function openModal(mode, item) {
    closeModal();
    if (widgets && widgets.menu) widgets.menu.hidden = true;
    const back = el("div", "cmf-key-modal-back");
    back.setAttribute("data-testid", "summary-key-modal");
    back.addEventListener("click", (event) => {
      if (event.target === back) closeModal();
    });
    const dialog = el("div", "cmf-key-modal");
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    const head = el("div", "cmf-key-modal-head");
    const heading = el("h3", "cmf-key-modal-title");
    heading.textContent = mode === "edit" ? "编辑密钥" : "添加密钥";
    const close = button("×", "summary-key-modal-close");
    close.className = "cmf-key-modal-x";
    close.setAttribute("aria-label", "关闭");
    close.addEventListener("click", () => closeModal());
    head.append(heading, close);
    dialog.appendChild(head);
    const state = { tab: "manual", mode, item: item || null, secretReal: false };
    if (mode === "add") {
      const tabs = el("div", "cmf-mode-track cmf-key-tabs");
      const manual = button("手动添加", "summary-key-tab-manual");
      const sync = button("从 CC Switch 同步", "summary-key-tab-sync");
      manual.className = "cmf-mode-opt is-selected";
      sync.className = "cmf-mode-opt";
      tabs.append(manual, sync);
      const manualPane = buildManualPane(state);
      const syncPane = buildSyncPane();
      syncPane.hidden = true;
      manual.addEventListener("click", () => {
        state.tab = "manual";
        manual.className = "cmf-mode-opt is-selected";
        sync.className = "cmf-mode-opt";
        manualPane.hidden = false;
        syncPane.hidden = true;
      });
      sync.addEventListener("click", () => {
        state.tab = "sync";
        sync.className = "cmf-mode-opt is-selected";
        manual.className = "cmf-mode-opt";
        manualPane.hidden = true;
        syncPane.hidden = false;
      });
      dialog.append(tabs, manualPane, syncPane);
    } else {
      dialog.appendChild(buildManualPane(state));
    }
    back.appendChild(dialog);
    document.body.appendChild(back);
    window.__cmfKeyModal = back;
  }

  function buildManualPane(state) {
    const pane = el("div", "cmf-key-form");
    const provider = selectBox("summary-key-provider");
    fillOptions(provider, ["", ...PROVIDERS], (value) => value || "请选择供应商");
    const model = field("summary-key-model", "text");
    model.placeholder = "例如 deepseek-chat";
    const note = field("summary-key-note", "text");
    note.placeholder = "便于识别，例如 工作常用";
    const secret = field("summary-key-secret-input", "password");
    secret.placeholder = state.mode === "edit" && state.item ? state.item.apiKeyMasked || "••••" : "sk-…";
    const eye = button("显示", "summary-key-secret-toggle");
    eye.className = "cmf-summary-eye";
    eye.setAttribute("aria-label", "显示密钥");
    const secretRow = el("label", "cmf-key-input");
    secretRow.append(secret, eye);
    const url = field("summary-key-url", "text");
    url.placeholder = "https://";
    if (state.item) {
      provider.value = PROVIDERS.includes(state.item.provider) ? state.item.provider : "";
      model.value = state.item.modelName || "";
      note.value = state.item.note || "";
      url.value = state.item.requestUrl || "";
    }
    provider.addEventListener("change", () => {
      const defaults = Object.values(cache.defaults || DEFAULT_URLS);
      if (!url.value || defaults.includes(url.value) || Object.values(DEFAULT_URLS).includes(url.value)) {
        url.value = (cache.defaults || DEFAULT_URLS)[provider.value] || DEFAULT_URLS[provider.value] || "";
      }
    });
    eye.addEventListener("click", () => void revealInForm(state, secret, eye));
    secret.addEventListener("input", () => {
      state.secretReal = true;
    });
    const error = el("p", "cmf-summary-fail");
    error.setAttribute("data-testid", "summary-key-error");
    const foot = el("div", "cmf-key-modal-foot");
    const testBtn = button("测试连接", "summary-key-test");
    testBtn.className = "cmf-summary-test";
    testBtn.addEventListener("click", () => void testConnection(state, { provider, model, secret, url }, testBtn));
    if (state.mode === "edit") {
      const left = el("div", "cmf-key-modal-left");
      const remove = button("删除", "summary-key-delete");
      remove.className = "cmf-summary-delete";
      remove.addEventListener("click", () => void removeKey(state.item));
      left.append(remove, testBtn);
      foot.appendChild(left);
    } else {
      foot.appendChild(testBtn);
    }
    const actions = el("div", "cmf-key-modal-actions");
    const cancel = button("取消", "summary-key-cancel");
    cancel.className = "cmf-summary-ghost";
    const save = button("保存", "summary-key-save");
    save.className = "cmf-summary-save";
    cancel.addEventListener("click", () => closeModal());
    save.addEventListener("click", () => void saveKey(state, { provider, model, note, secret, url, error }));
    actions.append(cancel, save);
    foot.appendChild(actions);
    pane.append(
      stackField("供应商", provider),
      stackField("模型名称", model),
      stackField("备注", note),
      stackField("API Key", secretRow),
      stackField("请求地址", url),
      error,
      foot,
    );
    return pane;
  }

  function buildSyncPane() {
    const pane = el("div", "cmf-key-sync");
    const card = el("div", "cmf-key-sync-card");
    const name = el("p", "cmf-key-sync-title");
    name.textContent = "一次性导入";
    const copy = el("p", "cmf-key-sync-copy");
    copy.textContent = "从本机 CC Switch 的配置文件读取已保存的供应商密钥并导入，不会修改 CC Switch 中的原有数据。";
    card.append(name, copy);
    const foot = el("div", "cmf-key-modal-foot");
    const actions = el("div", "cmf-key-modal-actions");
    const cancel = button("取消", "summary-sync-cancel");
    cancel.className = "cmf-summary-ghost";
    const start = button("开始同步", "summary-sync-start");
    start.className = "cmf-summary-save";
    cancel.addEventListener("click", () => closeModal());
    start.addEventListener("click", () => void startSync());
    actions.append(cancel, start);
    foot.appendChild(actions);
    pane.append(card, foot);
    return pane;
  }

  async function revealInForm(state, secret, eye) {
    if (secret.type === "text") {
      secret.type = "password";
      eye.textContent = "显示";
      return;
    }
    if (!state.secretReal && state.item && !secret.value) {
      try {
        const data = await request("POST", `/api/v1/summary/keys/${encodeURIComponent(state.item.id)}/reveal`, {});
        if (data && typeof data.apiKey === "string") {
          secret.value = data.apiKey;
          state.secretReal = true;
        }
      } catch {
        return;
      }
    }
    secret.type = "text";
    eye.textContent = "隐藏";
  }

  async function saveKey(state, fields) {
    fields.error.textContent = "";
    const body = {
      provider: fields.provider.value,
      note: fields.note.value,
      requestUrl: fields.url.value,
      modelName: fields.model.value,
    };
    if (!body.provider) {
      fields.error.textContent = "请选择供应商";
      return;
    }
    const typed = fields.secret.value;
    if (state.mode !== "edit" || state.secretReal) body.apiKey = typed;
    try {
      const saved = state.mode === "edit" && state.item
        ? await request("PATCH", `/api/v1/summary/keys/${encodeURIComponent(state.item.id)}`, body)
        : await request("POST", "/api/v1/summary/keys", body);
      const id = saved && saved.item ? saved.item.id : state.item && state.item.id;
      if (id) {
        const next = await request("PATCH", "/api/v1/summary/settings", { selectedKeyId: id });
        cache.selectedKeyId = next && next.selectedKeyId ? next.selectedKeyId : id;
      }
      closeModal();
      await tick();
    } catch (error) {
      fields.error.textContent = error && error.message ? error.message : "没有保存成功";
    }
  }

  async function removeKey(item) {
    if (!item) return;
    try {
      await request("DELETE", `/api/v1/summary/keys/${encodeURIComponent(item.id)}`);
      if (cache.selectedKeyId === item.id) cache.selectedKeyId = null;
      closeModal();
      await tick();
    } catch {
      syncControls();
    }
  }

  async function startSync() {
    closeModal();
    setSyncing(true);
    const before = new Set(cache.keys.map((item) => item.id));
    try {
      const bridge = typeof window !== "undefined" ? window.desktop : null;
      if (!shouldOfferCcSwitchImport(ctx, bridge)) {
        setSyncing(false);
        showToast("fail", "无法读取 CC Switch 库（文件不存在或格式不支持），请手动管理 API Key");
        return;
      }
      const result = await bridge.importCcSwitchOnce();
      if (!result || result.ok === false) {
        setSyncing(false);
        showToast("fail", "无法读取 CC Switch 库（文件不存在或格式不支持），请手动管理 API Key");
        return;
      }
      if (!result.entries || !result.entries.length) {
        setSyncing(false);
        showToast("fail", "未找到可用的CC switch数据");
        return;
      }
      const saved = await request("POST", "/api/v1/summary/keys/bulk", { items: result.entries });
      const created = saved && saved.created ? saved.created : 0;
      await tick();
      setSyncing(false);
      if (!created) {
        showToast("fail", "未找到可用的CC switch数据");
        return;
      }
      const fresh = cache.keys.find((item) => !before.has(item.id));
      if (fresh) {
        const next = await request("PATCH", "/api/v1/summary/settings", { selectedKeyId: fresh.id });
        cache.selectedKeyId = next && next.selectedKeyId ? next.selectedKeyId : fresh.id;
        syncControls();
      }
      showToast("ok", `已导入 ${created} 条密钥`);
    } catch {
      setSyncing(false);
      showToast("fail", "无法读取 CC Switch 库（文件不存在或格式不支持），请手动管理 API Key");
    }
  }

  async function testConnection(state, fields, testBtn) {
    if (testBtn) testBtn.disabled = true;
    try {
      const body = {
        provider: fields.provider.value,
        modelName: fields.model.value,
        requestUrl: fields.url.value,
      };
      if (state.secretReal && fields.secret.value) body.apiKey = fields.secret.value;
      else if (state.item) body.keyId = state.item.id;
      else body.apiKey = fields.secret.value;
      const result = await request("POST", "/api/v1/summary/keys/test", body);
      showToast(result && result.ok ? "ok" : "fail", result && result.ok ? "连接成功" : "连接失败");
    } catch {
      showToast("fail", "连接失败");
    } finally {
      if (testBtn) testBtn.disabled = false;
    }
  }

  function setSyncing(on) {
    const overlay = document.getElementById("cmf-sync-overlay");
    if (overlay) overlay.hidden = !on;
  }

  function showToast(kind, text) {
    const toast = document.getElementById("cmf-summary-toast");
    if (!toast) return;
    toast.hidden = false;
    toast.className = `cmf-toast is-${kind}`;
    toast.replaceChildren();
    const mark = document.createElement("span");
    mark.className = `cmf-toast-mark is-${kind}`;
    mark.textContent = kind === "ok" ? "✓" : "×";
    const label = document.createElement("span");
    label.textContent = text;
    toast.append(mark, label);
    toast.setAttribute("data-state", kind);
    clearTimeout(window.__cmfToastTimer);
    window.__cmfToastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  function closeModal() {
    if (window.__cmfKeyModal && window.__cmfKeyModal.parentNode) window.__cmfKeyModal.remove();
    window.__cmfKeyModal = null;
  }

  function syncControls() {
    if (!widgets || !controlsNode) return;
    widgets.off.className = cache.enabled ? "cmf-mode-opt" : "cmf-mode-opt is-selected";
    widgets.on.className = cache.enabled ? "cmf-mode-opt is-selected" : "cmf-mode-opt";
    widgets.off.setAttribute("aria-pressed", cache.enabled ? "false" : "true");
    widgets.on.setAttribute("aria-pressed", cache.enabled ? "true" : "false");
    widgets.keyBlock.hidden = !cache.enabled;
    const selected = cache.keys.find((item) => item.id === cache.selectedKeyId) || null;
    widgets.dropText.textContent = selected ? keyLabel(selected) : "请先添加密钥";
    widgets.dropText.className = selected ? "cmf-key-drop-label" : "cmf-key-drop-label is-empty";
    widgets.edit.disabled = !selected;
    widgets.edit.classList.toggle("is-disabled", !selected);
    renderMenu(selected);
  }

  function renderMenu(selected) {
    widgets.menu.replaceChildren();
    cache.keys.forEach((item) => {
      const row = el("button", "cmf-key-option");
      row.type = "button";
      row.setAttribute("role", "option");
      row.setAttribute("data-testid", "summary-key-option");
      if (selected && item.id === selected.id) row.classList.add("is-current");
      const radio = el("span", selected && item.id === selected.id ? "cmf-key-radio is-on" : "cmf-key-radio");
      radio.setAttribute("aria-hidden", "true");
      const text = span(keyLabel(item));
      text.className = "cmf-key-option-label";
      row.append(radio, text);
      row.addEventListener("click", () => void chooseKey(item));
      widgets.menu.appendChild(row);
    });
  }

  function keyLabel(item) {
    const note = String(item.note || "未命名").replace(/\s+/g, " ").trim() || "未命名";
    return `${note} · ${item.provider} · ${item.apiKeyMasked || "••••"}`;
  }

  function stackField(label, control) {
    const wrap = el("div", "cmf-key-stack");
    const name = span(label);
    name.className = "cmf-key-stack-label";
    if (control.tagName === "INPUT" || control.tagName === "SELECT") {
      const box = el("div", "cmf-key-input");
      box.appendChild(control);
      wrap.append(name, box);
    } else wrap.append(name, control);
    return wrap;
  }

  function fillOptions(select, values, labelFor) {
    const current = select.value;
    select.replaceChildren();
    values.forEach((value) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = labelFor(value);
      select.appendChild(option);
    });
    if (values.includes(current)) select.value = current;
  }

  function selectBox(testId) {
    const select = document.createElement("select");
    select.setAttribute("data-testid", testId);
    return select;
  }

  function field(testId, type) {
    const input = document.createElement("input");
    input.type = type;
    input.setAttribute("data-testid", testId);
    input.autocomplete = "off";
    input.spellcheck = false;
    return input;
  }

  function button(text, testId) {
    const node = document.createElement("button");
    node.type = "button";
    if (text) node.textContent = text;
    if (testId) node.setAttribute("data-testid", testId);
    return node;
  }

  function iconButton(testId, icon, label) {
    const node = button("", testId);
    node.className = "cmf-key-icon";
    node.setAttribute("aria-label", label);
    node.appendChild(icon);
    return node;
  }

  function plusIcon() {
    const svg = svgEl();
    svg.appendChild(svgPath("M8 3.2v9.6M3.2 8h9.6"));
    return svg;
  }

  function pencilIcon() {
    const svg = svgEl();
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "M9.8 2.6l3.6 3.6-7.2 7.2H2.6V9.8l7.2-7.2z");
    path.setAttribute("fill", "currentColor");
    svg.appendChild(path);
    return svg;
  }

  function chevron() {
    const svg = svgEl();
    svg.setAttribute("class", "cmf-key-chevron");
    svg.appendChild(svgPath("M4 6.2l4 4 4-4"));
    return svg;
  }

  function svgEl() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 16 16");
    svg.setAttribute("width", "16");
    svg.setAttribute("height", "16");
    svg.setAttribute("aria-hidden", "true");
    return svg;
  }

  function svgPath(d) {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "1.7");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    return path;
  }

  function span(text) {
    const node = document.createElement("span");
    node.textContent = text;
    return node;
  }

  function el(tag, className) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    return node;
  }

  function ensureStyle() {
    if (typeof document === "undefined" || document.getElementById("cmf-summary-style")) return;
    const style = document.createElement("style");
    style.id = "cmf-summary-style";
    style.textContent = [
      ".cmf-summary-slot{display:flex;flex-direction:column;flex:0 0 auto;min-width:0;min-height:auto}",
      ".cmf-summary-slot:has(.cmf-summary-text.is-long){flex:1 1 auto;overflow:hidden}",
      ".cmf-summary-main{margin:0 0 12px}",
      ".cmf-section-title{font-size:15px;font-weight:600;line-height:1.4;color:#141413}",
      ".cmf-mode-track{display:flex;align-items:stretch;margin-top:12px;height:40px;padding:3px;border-radius:9999px;background:#F0EEE6;box-shadow:inset 0 1px 2px rgba(20,20,19,.08),inset 0 2px 6px rgba(20,20,19,.05)}",
      ".cmf-mode-opt{flex:1;min-width:0;border:0;border-radius:9999px;background:transparent;color:#5E5D59;font-size:14px;font-weight:500;cursor:pointer}",
      ".cmf-mode-opt.is-selected{background:#141413;color:#FAF9F5;box-shadow:0 1px 2px rgba(20,20,19,.12),0 4px 10px rgba(20,20,19,.16)}",
      ".cmf-key-caption{margin:12px 0 0;font-size:13px;line-height:1.4;color:#5E5D59}",
      ".cmf-key-line{display:flex;align-items:center;gap:8px;margin-top:8px}",
      ".cmf-key-drop{position:relative;flex:1;min-width:0}",
      ".cmf-key-drop-btn{display:flex;align-items:center;gap:8px;box-sizing:border-box;width:100%;height:40px;padding:0 12px 0 14px;border:0;border-radius:999px;background:#fff;color:#141413;box-shadow:0 1px 2px rgba(20,20,19,.06),0 4px 10px rgba(20,20,19,.08);cursor:pointer}",
      ".cmf-key-drop-label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:left;font-size:13px}",
      ".cmf-key-drop-label.is-empty{color:#87867F}",
      ".cmf-key-chevron{flex:0 0 16px;width:16px;height:16px}",
      ".cmf-key-menu{position:absolute;left:0;right:0;top:calc(100% + 6px);z-index:40;max-height:168px;overflow:auto;padding:6px;border-radius:16px;background:#fff;box-shadow:0 8px 24px rgba(20,20,19,.16)}",
      ".cmf-key-option{display:flex;align-items:center;gap:8px;width:100%;padding:8px 10px;border:0;border-radius:12px;background:transparent;color:#141413;cursor:pointer;text-align:left}",
      ".cmf-key-option.is-current{background:#F0EEE6}",
      ".cmf-key-option-label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px}",
      ".cmf-key-radio{flex:0 0 14px;width:14px;height:14px;box-sizing:border-box;border:1.5px solid #B0AEA5;border-radius:999px;background:#fff}",
      ".cmf-key-radio.is-on{border:4px solid #141413}",
      ".cmf-key-icon{display:flex;flex:0 0 36px;align-items:center;justify-content:center;width:36px;height:36px;padding:0;border:0;border-radius:999px;background:#141413;color:#fff;cursor:pointer}",
      ".cmf-key-icon:disabled,.cmf-key-icon.is-disabled{background:#E6E4DC;color:#B0AEA5;cursor:default}",
      ".cmf-key-modal-back{position:fixed;inset:0;z-index:80;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(20,20,19,.28)}",
      ".cmf-key-modal{width:min(340px,100%);max-height:calc(100vh - 36px);overflow:auto;box-sizing:border-box;padding:16px 16px 14px;border-radius:24px;background:#fff;box-shadow:0 12px 32px rgba(20,20,19,.18)}",
      ".cmf-key-modal-head{display:flex;align-items:center;justify-content:space-between;gap:12px}",
      ".cmf-key-modal-title{margin:0;font-size:16px;font-weight:600;color:#141413}",
      ".cmf-key-modal-x{width:28px;height:28px;border:0;border-radius:999px;background:transparent;color:#5E5D59;font-size:20px;line-height:1;cursor:pointer}",
      ".cmf-key-tabs{margin-top:14px}",
      ".cmf-key-form,.cmf-key-sync{margin-top:14px}",
      ".cmf-key-stack{display:block;margin-top:10px}",
      ".cmf-key-stack-label{display:block;margin-bottom:6px;font-size:13px;color:#141413}",
      ".cmf-key-input{display:flex;align-items:center;gap:6px;min-height:40px;padding:0 12px;border-radius:12px;background:#F0EEE6}",
      ".cmf-key-input input,.cmf-key-input select{flex:1;min-width:0;border:0;background:transparent;color:#141413;font-size:14px;outline:none}",
      ".cmf-summary-eye{flex:0 0 auto;border:0;background:transparent;color:#5E5D59;font-size:12px;cursor:pointer}",
      ".cmf-key-modal-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:16px}",
      ".cmf-key-modal-left{display:flex;align-items:center;gap:12px}",
      ".cmf-summary-test{border:0;background:transparent;color:#141413;font-size:14px;padding:0;cursor:pointer;text-decoration:none}",
      ".cmf-summary-test:disabled{opacity:.45}",
      ".cmf-key-modal-actions{display:flex;gap:8px;margin-left:auto}",
      ".cmf-summary-ghost,.cmf-summary-save,.cmf-summary-delete{border:0;cursor:pointer;font-size:14px}",
      ".cmf-summary-ghost,.cmf-summary-save{height:36px;padding:0 16px;border-radius:999px}",
      ".cmf-summary-ghost{background:#fff;color:#141413;box-shadow:0 1px 2px rgba(20,20,19,.06),0 4px 10px rgba(20,20,19,.08)}",
      ".cmf-summary-save{background:#141413;color:#FAF9F5}",
      ".cmf-summary-delete{background:transparent;color:#c44536;padding:0}",
      ".cmf-summary-fail{min-height:0;margin:8px 0 0;color:#8d342c;font-size:12px}",
      ".cmf-key-sync-card{padding:14px;border-radius:16px;background:#F7F6F2}",
      ".cmf-key-sync-title{margin:0 0 6px;font-size:14px;font-weight:600;color:#141413}",
      ".cmf-key-sync-copy{margin:0;font-size:13px;line-height:1.5;color:#5E5D59}",
      ".cmf-sync-overlay{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(20,20,19,.45)}",
      ".cmf-sync-card{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;width:132px;height:116px;border-radius:18px;background:#fff}",
      ".cmf-sync-spin{width:28px;height:28px;border:3px solid #E6E4DC;border-top-color:#141413;border-radius:999px;animation:cmf-spin .8s linear infinite}",
      ".cmf-sync-label{margin:0;font-size:13px;color:#141413}",
      "@keyframes cmf-spin{to{transform:rotate(360deg)}}",
      ".cmf-toast{position:fixed;left:50%;bottom:22px;z-index:110;transform:translateX(-50%);display:flex;align-items:center;gap:8px;max-width:calc(100% - 32px);padding:10px 14px;border-radius:999px;background:#141413;color:#fff;font-size:13px;line-height:1.3;white-space:nowrap}",
      ".cmf-toast-mark{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:999px;font-size:12px;font-weight:700;color:#fff}",
      ".cmf-toast-mark.is-ok{background:#1f7a3a}",
      ".cmf-toast-mark.is-fail{background:#c44536}",
      ".cmf-summary-hint,.cmf-summary-label{color:#5E5D59}",
      ".cmf-summary-area{display:flex;flex-direction:column;min-height:0;margin:8px 0 0;padding:8px 10px;border-radius:12px;background:#fff}",
      ".cmf-summary-area:has(.cmf-summary-text.is-long){flex:1 1 auto;min-height:0;overflow:hidden}",
      ".cmf-summary-label{margin:0 0 4px;font-size:12px;font-weight:600;flex:0 0 auto}",
      ".cmf-summary-text{margin:0;height:auto;max-height:none;overflow:visible;white-space:pre-wrap;word-break:break-word;font-size:13px;line-height:1.5;color:#141413}",
      ".cmf-summary-text.is-long{flex:1 1 300px;height:auto;min-height:0;max-height:300px;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain}",
      ".cmf-approval-scroll,[data-approval-scroll]{flex:1 1 120px;min-height:120px}",
      ".cmf-summary-main [hidden]{display:none}",
    ].join("");
    document.head.appendChild(style);
  }

  return {
    setContext,
    controlsRef,
    areaRef,
    shouldOfferCcSwitchImport,
    summaryLayout,
    summaryScrollPlan,
    PROVIDERS,
    DEFAULT_URLS,
  };
});
