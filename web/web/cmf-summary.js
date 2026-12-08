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
  let selectionDirty = false;
  let keyPanelOpen = false;
  let editingId = null;
  let importReason = "";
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
    controlsNode = node || null;
    if (!node) {
      widgets = null;
      maybeStop();
      return;
    }
    ensureStyle();
    if (!node.querySelector("[data-testid='summary-controls']")) buildControls(node);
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

  function renderArea(element, summary, requestId) {
    if (!element) return;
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
    if (summary.status === "ready" && summary.text) {
      const text = document.createElement("p");
      text.className = "cmf-summary-text";
      text.setAttribute("data-testid", "summary-text");
      text.textContent = summary.text;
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
  }

  function buildControls(node) {
    const root = el("div", "cmf-summary-controls");
    root.setAttribute("data-testid", "summary-controls");
    const toggleLabel = el("label", "cmf-summary-line");
    const toggle = el("input");
    toggle.type = "checkbox";
    toggle.setAttribute("data-testid", "summary-toggle");
    toggle.addEventListener("change", () => {
      request("PATCH", "/api/v1/summary/settings", { enabled: toggle.checked })
        .then((next) => {
          cache.enabled = Boolean(next && next.enabled);
          void tick();
        })
        .catch(() => {
          formError = "没有保存成功";
          syncControls();
        });
    });
    toggleLabel.append(toggle, span("中文摘要"));
    const provider = selectBox("summary-provider");
    const model = selectBox("summary-model");
    const key = selectBox("summary-key");
    provider.addEventListener("change", () => {
      selectionDirty = true;
      refillModel(provider.value, "");
      refillKeys(provider.value, model.value, "");
      void commitSelection();
    });
    model.addEventListener("change", () => {
      selectionDirty = true;
      refillKeys(provider.value, model.value, "");
      void commitSelection();
    });
    key.addEventListener("change", () => {
      selectionDirty = true;
      void commitSelection();
    });
    const manage = button("管理密钥", "summary-keys-manage");
    manage.addEventListener("click", () => {
      keyPanelOpen = !keyPanelOpen;
      syncControls();
    });
    const row = el("div", "cmf-summary-actions");
    row.appendChild(manage);
    let importButton = null;
    let importMessage = null;
    if (shouldOfferCcSwitchImport(ctx, typeof window !== "undefined" ? window.desktop : null)) {
      importButton = button("从 CC Switch 导入一次", "cc-switch-import");
      importButton.addEventListener("click", () => void importOnce());
      importMessage = el("p", "cmf-summary-hint");
      importMessage.setAttribute("data-testid", "cc-switch-import-reason");
      row.appendChild(importButton);
    }
    const panel = el("div", "cmf-summary-keys");
    panel.setAttribute("data-testid", "summary-key-panel");
    const formProvider = selectBox("summary-key-provider");
    const note = field("summary-key-note", "text");
    const url = field("summary-key-url", "text");
    const secret = field("summary-key-secret-input", "password");
    const secretToggle = button("显示", "summary-key-secret-toggle");
    secretToggle.addEventListener("click", () => {
      secret.type = secret.type === "password" ? "text" : "password";
      secretToggle.textContent = secret.type === "password" ? "显示" : "隐藏";
    });
    const modelName = field("summary-key-model", "text");
    formProvider.addEventListener("change", () => {
      const defaults = Object.values(cache.defaults || DEFAULT_URLS);
      if (!url.value || defaults.includes(url.value) || Object.values(DEFAULT_URLS).includes(url.value)) {
        url.value = (cache.defaults || DEFAULT_URLS)[formProvider.value] || DEFAULT_URLS[formProvider.value] || "";
      }
    });
    const save = button("添加", "summary-key-save");
    const cancel = button("取消", "summary-key-cancel");
    save.addEventListener("click", () => void saveKey());
    cancel.addEventListener("click", () => {
      editingId = null;
      formError = "";
      clearDraft();
      syncControls();
    });
    const error = el("p", "cmf-summary-fail");
    error.setAttribute("data-testid", "summary-key-error");
    const list = el("div", "cmf-summary-key-list");
    list.setAttribute("data-testid", "summary-key-list");
    panel.append(
      labeled("供应商", formProvider),
      labeled("备注", note),
      labeled("请求地址", url),
      labeled("API Key", secret),
      secretToggle,
      labeled("模型名称", modelName),
      save,
      cancel,
      error,
      list,
    );
    root.append(toggleLabel, labeled("供应商", provider), labeled("模型名称", model), labeled("API Key", key), row);
    if (importMessage) root.appendChild(importMessage);
    root.appendChild(panel);
    node.replaceChildren(root);
    node.__cmf = { toggle, provider, model, key, importButton, importMessage, panel, formProvider, note, url, secret, secretToggle, modelName, save, cancel, error, list };
    fillProviderOptions(provider, true);
    fillProviderOptions(formProvider, true);
  }

  async function commitSelection() {
    const chosen = cache.keys.find((item) => item.id === (widgets && widgets.key.value));
    const provider = widgets.provider.value;
    const model = widgets.model.value;
    const complete = Boolean(provider && model && chosen && chosen.provider === provider && chosen.modelName === model && chosen.hasApiKey);
    const nextId = complete ? chosen.id : null;
    if ((nextId || null) === (cache.selectedKeyId || null)) {
      selectionDirty = false;
      return;
    }
    try {
      const next = await request("PATCH", "/api/v1/summary/settings", { selectedKeyId: nextId });
      cache.selectedKeyId = next && next.selectedKeyId ? next.selectedKeyId : null;
      selectionDirty = false;
      void tick();
    } catch {
      formError = "没有保存成功";
      selectionDirty = false;
      syncControls();
    }
  }

  async function saveKey() {
    if (!widgets) return;
    formError = "";
    const body = {
      provider: widgets.formProvider.value,
      note: widgets.note.value,
      requestUrl: widgets.url.value,
      modelName: widgets.modelName.value,
    };
    if (!body.provider) {
      formError = "请选择供应商";
      syncControls();
      return;
    }
    if (!editingId || widgets.secret.value) body.apiKey = widgets.secret.value;
    try {
      if (editingId) await request("PATCH", `/api/v1/summary/keys/${encodeURIComponent(editingId)}`, body);
      else await request("POST", "/api/v1/summary/keys", body);
      editingId = null;
      clearDraft();
      await tick();
    } catch (error) {
      formError = error && error.message ? error.message : "没有保存成功";
      syncControls();
    }
  }

  async function importOnce() {
    if (importing) return;
    importing = true;
    importReason = "";
    try {
      const bridge = typeof window !== "undefined" ? window.desktop : null;
      if (!shouldOfferCcSwitchImport(ctx, bridge)) {
        importReason = "CC Switch 库无法读取";
        return;
      }
      const result = await bridge.importCcSwitchOnce();
      if (!result || result.ok === false) {
        importReason = (result && result.reason) || "CC Switch 库无法读取";
        return;
      }
      if (!result.entries || !result.entries.length) {
        importReason = result.reason || "没有可导入的 kimi、qwen、deepseek 或 GLM 条目";
        return;
      }
      const saved = await request("POST", "/api/v1/summary/keys/bulk", { items: result.entries });
      const created = saved && saved.created ? saved.created : 0;
      const skipped = saved && saved.skipped ? saved.skipped : 0;
      importReason = created ? (skipped ? `已写入 ${created} 条，跳过 ${skipped} 条。` : `已写入 ${created} 条。`) : "没有写入新的密钥。";
      await tick();
    } catch {
      importReason = "CC Switch 库无法读取";
    } finally {
      importing = false;
      syncControls();
    }
  }

  function syncControls() {
    if (!widgets || !controlsNode) return;
    if (document.activeElement !== widgets.toggle) widgets.toggle.checked = cache.enabled;
    if (!selectionDirty) hydrateSelection();
    widgets.panel.hidden = !keyPanelOpen;
    if (widgets.importMessage) {
      widgets.importMessage.textContent = importReason;
      widgets.importMessage.hidden = !importReason;
    }
    widgets.save.textContent = editingId ? "保存" : "添加";
    widgets.error.textContent = formError;
    const signature = `${cache.keys.map((item) => [item.id, item.provider, item.note, item.modelName, item.apiKeyMasked, item.requestUrl, item.updatedAt].join("|")).join(";")}|${[...revealed.keys()].join(",")}|${editingId || ""}`;
    if (signature !== listSignature) {
      listSignature = signature;
      renderKeyList();
    }
    if (!editingFocused()) fillDraftFromState();
  }

  function hydrateSelection() {
    const chosen = cache.keys.find((item) => item.id === cache.selectedKeyId);
    const focused = [widgets.provider, widgets.model, widgets.key].includes(document.activeElement);
    if (focused) return;
    const provider = chosen && PROVIDERS.includes(chosen.provider) ? chosen.provider : widgets.provider.value;
    widgets.provider.value = PROVIDERS.includes(provider) ? provider : "";
    refillModel(widgets.provider.value, chosen ? chosen.modelName : widgets.model.value);
    refillKeys(widgets.provider.value, widgets.model.value, chosen ? chosen.id : widgets.key.value);
  }

  function refillModel(provider, preferred) {
    const names = [];
    cache.keys.forEach((item) => {
      if (item.provider === provider && item.modelName && !names.includes(item.modelName)) names.push(item.modelName);
    });
    fillOptions(widgets.model, ["", ...names], (value) => (value ? value : "请选择"));
    widgets.model.value = names.includes(preferred) ? preferred : "";
  }

  function refillKeys(provider, model, preferred) {
    const matches = cache.keys.filter((item) => item.provider === provider && item.modelName === model && model);
    fillOptions(widgets.key, ["", ...matches.map((item) => item.id)], (value) => {
      if (!value) return "请选择";
      const item = matches.find((row) => row.id === value);
      if (!item) return "请选择";
      return `${item.note || "未命名"} ${item.apiKeyMasked || ""}`.trim();
    });
    widgets.key.value = matches.some((item) => item.id === preferred) ? preferred : "";
  }

  function renderKeyList() {
    widgets.list.replaceChildren();
    if (!cache.keys.length) {
      const empty = el("p", "cmf-summary-hint");
      empty.textContent = "还没有密钥";
      widgets.list.appendChild(empty);
      return;
    }
    cache.keys.forEach((item) => {
      const row = el("div", "cmf-summary-key-row");
      row.setAttribute("data-testid", "summary-key-row");
      const title = el("p", "cmf-summary-key-title");
      title.textContent = `${item.provider} ${item.note || ""} ${item.modelName || ""}`.trim();
      const secret = el("p", "cmf-summary-key-secret");
      secret.setAttribute("data-testid", "summary-key-mask");
      const shown = revealed.get(item.id);
      secret.textContent = shown || item.apiKeyMasked || "••••";
      const reveal = button(shown ? "隐藏" : "显示", "summary-key-reveal");
      reveal.addEventListener("click", () => void toggleReveal(item.id));
      const edit = button("编辑", "summary-key-edit");
      edit.addEventListener("click", () => beginEdit(item));
      const remove = button("删除", "summary-key-delete");
      remove.addEventListener("click", () => void removeKey(item.id));
      row.append(title, secret, reveal, edit, remove);
      widgets.list.appendChild(row);
    });
  }

  async function toggleReveal(id) {
    if (revealed.has(id)) {
      revealed.delete(id);
      listSignature = "";
      syncControls();
      return;
    }
    try {
      const data = await request("POST", `/api/v1/summary/keys/${encodeURIComponent(id)}/reveal`, {});
      if (data && typeof data.apiKey === "string") revealed.set(id, data.apiKey);
      listSignature = "";
      syncControls();
    } catch (error) {
      formError = error && error.message ? error.message : "没有保存成功";
      syncControls();
    }
  }

  function beginEdit(item) {
    editingId = item.id;
    keyPanelOpen = true;
    formError = "";
    widgets.formProvider.value = item.provider;
    widgets.note.value = item.note || "";
    widgets.url.value = item.requestUrl || "";
    widgets.modelName.value = item.modelName || "";
    widgets.secret.value = "";
    syncControls();
  }

  async function removeKey(id) {
    try {
      await request("DELETE", `/api/v1/summary/keys/${encodeURIComponent(id)}`);
      revealed.delete(id);
      if (editingId === id) {
        editingId = null;
        clearDraft();
      }
      listSignature = "";
      await tick();
    } catch (error) {
      formError = error && error.message ? error.message : "没有保存成功";
      syncControls();
    }
  }

  function fillDraftFromState() {
    if (editingId) return;
    if (!widgets.formProvider.value) widgets.formProvider.value = "";
  }

  function editingFocused() {
    return [widgets.formProvider, widgets.note, widgets.url, widgets.secret, widgets.modelName].includes(document.activeElement);
  }

  function clearDraft() {
    if (!widgets) return;
    widgets.note.value = "";
    widgets.url.value = "";
    widgets.secret.value = "";
    widgets.modelName.value = "";
    widgets.secret.type = "password";
    widgets.secretToggle.textContent = "显示";
  }

  function fillProviderOptions(select, includeBlank) {
    const values = includeBlank ? ["", ...PROVIDERS] : PROVIDERS.slice();
    fillOptions(select, values, (value) => value || "请选择");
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

  function labeled(text, control) {
    const label = el("label", "cmf-summary-field");
    const name = span(text);
    label.append(name, control);
    return label;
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
    if (testId === "summary-key-secret-input") input.placeholder = "留空则不修改密钥";
    return input;
  }

  function button(text, testId) {
    const node = document.createElement("button");
    node.type = "button";
    node.textContent = text;
    node.setAttribute("data-testid", testId);
    return node;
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
      ".cmf-summary-slot{flex:0 0 auto;min-width:0}",
      ".cmf-summary-slot:empty{display:none}",
      ".cmf-summary-controls{max-height:12rem;overflow:auto;margin:8px 0 0;padding:8px;border-radius:12px;background:#F0EEE6;color:#141413;font-size:12px;line-height:1.4}",
      ".cmf-summary-line,.cmf-summary-field{display:flex;align-items:center;gap:6px;margin:4px 0}",
      ".cmf-summary-field{align-items:flex-start;flex-direction:column}",
      ".cmf-summary-controls select,.cmf-summary-controls input{width:100%;box-sizing:border-box;border:0;border-radius:8px;padding:4px 6px;background:#fff;color:#141413;font-size:12px}",
      ".cmf-summary-controls button{border:0;border-radius:999px;background:#fff;color:#141413;padding:4px 10px;font-size:12px;cursor:pointer}",
      ".cmf-summary-actions{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}",
      ".cmf-summary-keys{margin-top:6px}",
      ".cmf-summary-key-row{padding:6px 0;border-top:1px solid rgba(20,20,19,.08)}",
      ".cmf-summary-key-title,.cmf-summary-key-secret,.cmf-summary-hint,.cmf-summary-fail{margin:2px 0;word-break:break-word}",
      ".cmf-summary-fail{color:#8d342c}",
      ".cmf-summary-hint,.cmf-summary-label{color:#5E5D59}",
      ".cmf-summary-area{margin:8px 0 0}",
      ".cmf-summary-label{margin:0 0 4px;font-size:12px;font-weight:600}",
      ".cmf-summary-text{margin:0;max-height:4.5rem;overflow:auto;white-space:pre-wrap;word-break:break-word;font-size:13px;line-height:1.5;color:#141413}",
      ".cmf-summary-controls [hidden]{display:none}",
    ].join("");
    document.head.appendChild(style);
  }

  return {
    setContext,
    controlsRef,
    areaRef,
    shouldOfferCcSwitchImport,
    PROVIDERS,
    DEFAULT_URLS,
  };
});
