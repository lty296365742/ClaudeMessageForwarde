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
    const panel = el("div", "cmf-summary-panel");
    panel.setAttribute("data-testid", "summary-key-panel");
    panel.hidden = true;
    const grid = el("div", "cmf-summary-grid");
    const formProvider = selectBox("summary-key-provider");
    const modelName = field("summary-key-model", "text");
    const note = field("summary-key-note", "text");
    const secretWrap = el("label", "cmf-summary-field");
    const secretName = span("API Key");
    const secret = field("summary-key-secret-input", "password");
    const secretToggle = button("显示", "summary-key-secret-toggle");
    secretToggle.className = "cmf-summary-eye";
    secretWrap.append(secretName, secret, secretToggle);
    const url = field("summary-key-url", "text");
    const urlField = labeled("请求地址", url);
    urlField.classList.add("is-wide");
    grid.append(labeled("供应商", formProvider), labeled("模型名称", modelName), labeled("备注", note), secretWrap, urlField);
    const actions = el("div", "cmf-summary-actions");
    let importButton = null;
    if (shouldOfferCcSwitchImport(ctx, typeof window !== "undefined" ? window.desktop : null)) {
      importButton = button("从 CC Switch 导入", "cc-switch-import");
      importButton.className = "cmf-summary-ghost";
      importButton.addEventListener("click", () => void importOnce());
      actions.appendChild(importButton);
    }
    const remove = button("删除", "summary-key-delete");
    remove.className = "cmf-summary-delete";
    const create = button("新增", "summary-key-new");
    create.className = "cmf-summary-ghost";
    const save = button("保存", "summary-key-save");
    save.className = "cmf-summary-save";
    remove.addEventListener("click", () => void removeKey());
    create.addEventListener("click", () => beginNew());
    save.addEventListener("click", () => void saveKey());
    actions.append(remove, create, save);
    const banner = el("p", "cmf-summary-banner");
    banner.setAttribute("data-testid", "cc-switch-import-reason");
    banner.hidden = true;
    const error = el("p", "cmf-summary-fail");
    error.setAttribute("data-testid", "summary-key-error");
    const head = el("div", "cmf-summary-list-head");
    head.append(span("已存密钥"), span("选中的一条用于生成摘要"));
    const list = el("div", "cmf-summary-key-list");
    list.setAttribute("data-testid", "summary-key-list");
    panel.append(grid, actions, banner, error, head, list);
    root.append(title, track, panel);
    node.replaceChildren(root);
    formProvider.addEventListener("change", () => {
      formDirty = true;
      const defaults = Object.values(cache.defaults || DEFAULT_URLS);
      if (!url.value || defaults.includes(url.value) || Object.values(DEFAULT_URLS).includes(url.value)) {
        url.value = (cache.defaults || DEFAULT_URLS)[formProvider.value] || DEFAULT_URLS[formProvider.value] || "";
      }
    });
    [modelName, note, url, secret].forEach((input) => input.addEventListener("input", () => {
      formDirty = true;
      if (input === secret) secretIsReal = true;
    }));
    secretToggle.addEventListener("click", () => void toggleSecret());
    node.__cmf = { off, on, panel, formProvider, modelName, note, url, secret, secretToggle, save, remove, create, importButton, banner, error, list };
    fillProviderOptions(formProvider, true);
  }

  async function setEnabled(enabled) {
    try {
      const next = await request("PATCH", "/api/v1/summary/settings", { enabled: Boolean(enabled) });
      cache.enabled = Boolean(next && next.enabled);
      void tick();
    } catch {
      formError = "没有保存成功";
      syncControls();
    }
  }

  async function chooseKey(item) {
    formDirty = false;
    loadForm(item);
    if (!item || item.id === cache.selectedKeyId) return;
    try {
      const next = await request("PATCH", "/api/v1/summary/settings", { selectedKeyId: item.id });
      cache.selectedKeyId = next && next.selectedKeyId ? next.selectedKeyId : item.id;
      listSignature = "";
      syncControls();
      void tick();
    } catch {
      formError = "没有保存成功";
      syncControls();
    }
  }

  function beginNew() {
    formDirty = true;
    editingId = null;
    loadedId = null;
    secretIsReal = false;
    if (!widgets) return;
    widgets.formProvider.value = "";
    widgets.modelName.value = "";
    widgets.note.value = "";
    widgets.url.value = "";
    widgets.secret.value = "";
    widgets.secret.placeholder = "";
    widgets.secret.type = "password";
    widgets.secretToggle.textContent = "显示";
    formError = "";
  }

  function loadForm(item) {
    if (!widgets) return;
    editingId = item ? item.id : null;
    loadedId = item ? item.id : null;
    secretIsReal = false;
    widgets.formProvider.value = item && PROVIDERS.includes(item.provider) ? item.provider : "";
    widgets.modelName.value = item ? item.modelName || "" : "";
    widgets.note.value = item ? item.note || "" : "";
    widgets.url.value = item ? item.requestUrl || "" : "";
    widgets.secret.value = "";
    widgets.secret.placeholder = item && item.apiKeyMasked ? item.apiKeyMasked : "";
    widgets.secret.type = "password";
    widgets.secretToggle.textContent = "显示";
  }

  async function toggleSecret() {
    if (!widgets) return;
    if (widgets.secret.type === "text") {
      widgets.secret.type = "password";
      widgets.secretToggle.textContent = "显示";
      return;
    }
    if (!secretIsReal && editingId && !widgets.secret.value) {
      try {
        const data = await request("POST", `/api/v1/summary/keys/${encodeURIComponent(editingId)}/reveal`, {});
        if (data && typeof data.apiKey === "string") {
          widgets.secret.value = data.apiKey;
          secretIsReal = true;
        }
      } catch (error) {
        formError = error && error.message ? error.message : "没有保存成功";
        syncControls();
        return;
      }
    }
    widgets.secret.type = "text";
    widgets.secretToggle.textContent = "隐藏";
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
    const typedSecret = widgets.secret.value;
    if (!editingId || secretIsReal || (typedSecret && typedSecret !== widgets.secret.placeholder)) body.apiKey = typedSecret;
    try {
      const saved = editingId
        ? await request("PATCH", `/api/v1/summary/keys/${encodeURIComponent(editingId)}`, body)
        : await request("POST", "/api/v1/summary/keys", body);
      const id = saved && saved.item ? saved.item.id : editingId;
      formDirty = false;
      loadedId = undefined;
      if (id) {
        const next = await request("PATCH", "/api/v1/summary/settings", { selectedKeyId: id });
        cache.selectedKeyId = next && next.selectedKeyId ? next.selectedKeyId : id;
      }
      listSignature = "";
      await tick();
    } catch (error) {
      formError = error && error.message ? error.message : "没有保存成功";
      syncControls();
    }
  }

  async function removeKey() {
    if (!editingId) {
      beginNew();
      formDirty = false;
      return;
    }
    const id = editingId;
    try {
      await request("DELETE", `/api/v1/summary/keys/${encodeURIComponent(id)}`);
      if (cache.selectedKeyId === id) cache.selectedKeyId = null;
      formDirty = false;
      loadedId = undefined;
      listSignature = "";
      await tick();
    } catch (error) {
      formError = error && error.message ? error.message : "没有保存成功";
      syncControls();
    }
  }

  async function importOnce() {
    if (importing) return;
    importing = true;
    importState = "";
    importText = "";
    try {
      const bridge = typeof window !== "undefined" ? window.desktop : null;
      if (!shouldOfferCcSwitchImport(ctx, bridge)) {
        importState = "fail";
        importText = "无法读取 CC Switch 库（文件不存在或格式不支持），请手动管理 API Key";
        return;
      }
      const result = await bridge.importCcSwitchOnce();
      if (!result || result.ok === false) {
        importState = "fail";
        importText = "无法读取 CC Switch 库（文件不存在或格式不支持），请手动管理 API Key";
        return;
      }
      if (!result.entries || !result.entries.length) {
        importState = "empty";
        importText = "未找到可导入的密钥，请手动填写";
        return;
      }
      const saved = await request("POST", "/api/v1/summary/keys/bulk", { items: result.entries });
      const created = saved && saved.created ? saved.created : 0;
      if (!created) {
        importState = "empty";
        importText = "未找到可导入的密钥，请手动填写";
      } else {
        importState = "ok";
        importText = `已从 CC Switch 导入 ${created} 条密钥`;
      }
      listSignature = "";
      await tick();
    } catch {
      importState = "fail";
      importText = "无法读取 CC Switch 库（文件不存在或格式不支持），请手动管理 API Key";
    } finally {
      importing = false;
      syncControls();
    }
  }

  function syncControls() {
    if (!widgets || !controlsNode) return;
    widgets.off.className = cache.enabled ? "cmf-mode-opt" : "cmf-mode-opt is-selected";
    widgets.on.className = cache.enabled ? "cmf-mode-opt is-selected" : "cmf-mode-opt";
    widgets.off.setAttribute("aria-pressed", cache.enabled ? "false" : "true");
    widgets.on.setAttribute("aria-pressed", cache.enabled ? "true" : "false");
    widgets.panel.hidden = !cache.enabled;
    widgets.banner.hidden = !importState;
    widgets.banner.textContent = importText;
    widgets.banner.className = `cmf-summary-banner${importState ? ` is-${importState}` : ""}`;
    widgets.banner.setAttribute("data-state", importState || "");
    widgets.error.textContent = formError;
    const signature = `${cache.selectedKeyId || ""}|${cache.keys.map((item) => [item.id, item.provider, item.note, item.modelName, item.apiKeyMasked, item.requestUrl, item.updatedAt].join("|")).join(";")}`;
    if (signature !== listSignature) {
      listSignature = signature;
      renderKeyList();
    }
    if (!formDirty && !editingFocused() && cache.selectedKeyId !== loadedId) {
      loadForm(cache.keys.find((item) => item.id === cache.selectedKeyId) || null);
    }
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
      const row = el("label", "cmf-summary-key-row");
      row.setAttribute("data-testid", "summary-key-row");
      if (item.id === cache.selectedKeyId) row.classList.add("is-current");
      const pick = document.createElement("input");
      pick.type = "radio";
      pick.name = "summary-active-key";
      pick.setAttribute("data-testid", "summary-key-pick");
      pick.checked = item.id === cache.selectedKeyId;
      pick.addEventListener("change", () => void chooseKey(item));
      const title = span(`${item.note || "未命名"} · ${item.provider} · ${item.apiKeyMasked || "••••"}`);
      title.className = "cmf-summary-key-title";
      row.append(pick, title);
      if (item.id === cache.selectedKeyId) {
        const badge = span("使用中");
        badge.className = "cmf-summary-using";
        badge.setAttribute("data-testid", "summary-key-active");
        row.appendChild(badge);
      }
      widgets.list.appendChild(row);
    });
  }

  function editingFocused() {
    if (!widgets) return false;
    return [widgets.formProvider, widgets.modelName, widgets.note, widgets.url, widgets.secret].includes(document.activeElement);
  }

  function fillProviderOptions(select) {
    fillOptions(select, ["", ...PROVIDERS], (value) => value || "请选择");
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
    label.append(span(text), control);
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
    return input;
  }

  function button(text, testId) {
    const node = document.createElement("button");
    node.type = "button";
    node.textContent = text;
    if (testId) node.setAttribute("data-testid", testId);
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
      ".cmf-summary-main{margin:0 0 24px}",
      ".cmf-section-title{font-size:15px;font-weight:600;line-height:1.4;color:#141413}",
      ".cmf-mode-track{display:flex;align-items:stretch;margin-top:12px;height:40px;padding:3px;border-radius:9999px;background:#F0EEE6;box-shadow:inset 0 1px 2px rgba(20,20,19,.08),inset 0 2px 6px rgba(20,20,19,.05)}",
      ".cmf-mode-opt{flex:1;min-width:0;border:0;border-radius:9999px;background:transparent;color:#5E5D59;font-size:14px;font-weight:500;cursor:pointer}",
      ".cmf-mode-opt.is-selected{background:#141413;color:#FAF9F5;box-shadow:0 1px 2px rgba(20,20,19,.12),0 4px 10px rgba(20,20,19,.16)}",
      ".cmf-summary-panel{max-height:240px;margin-top:12px;overflow:auto;padding:12px;border-radius:16px;background:#fff;box-shadow:0 1px 2px rgba(20,20,19,.04),0 6px 16px rgba(20,20,19,.08)}",
      ".cmf-summary-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}",
      ".cmf-summary-field{display:flex;align-items:center;gap:6px;min-width:0;padding:6px 8px;border-radius:12px;background:#F0EEE6;color:#141413;font-size:13px}",
      ".cmf-summary-field.is-wide{grid-column:1 / -1}",
      ".cmf-summary-field>span{flex:0 0 auto;color:#5E5D59;font-size:12px}",
      ".cmf-summary-field input,.cmf-summary-field select{flex:1;min-width:0;border:0;background:transparent;color:#141413;font-size:13px;outline:none}",
      ".cmf-summary-eye{flex:0 0 auto;border:0;background:transparent;color:#5E5D59;font-size:12px;cursor:pointer}",
      ".cmf-summary-actions{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:10px}",
      ".cmf-summary-ghost,.cmf-summary-save,.cmf-summary-delete{border:0;cursor:pointer;font-size:13px}",
      ".cmf-summary-ghost,.cmf-summary-save{height:32px;padding:0 12px;border-radius:999px}",
      ".cmf-summary-ghost{background:#fff;color:#141413;box-shadow:0 1px 2px rgba(20,20,19,.06),0 4px 10px rgba(20,20,19,.08)}",
      ".cmf-summary-save{margin-left:auto;background:#141413;color:#FAF9F5}",
      ".cmf-summary-delete{background:transparent;color:#c44536;padding:0 4px}",
      ".cmf-summary-banner{margin:8px 0 0;padding:8px 10px;border-radius:10px;font-size:12px;line-height:1.45}",
      ".cmf-summary-banner.is-ok{background:#e7f6ec;color:#1f7a3a}",
      ".cmf-summary-banner.is-empty{background:#F0EEE6;color:#5E5D59}",
      ".cmf-summary-banner.is-fail{background:#f8ebe7;color:#8d342c}",
      ".cmf-summary-fail{margin:6px 0 0;color:#8d342c;font-size:12px}",
      ".cmf-summary-list-head{display:flex;justify-content:space-between;gap:8px;margin-top:12px;color:#5E5D59;font-size:12px}",
      ".cmf-summary-key-list{display:grid;gap:8px;margin-top:8px}",
      ".cmf-summary-key-row{display:flex;align-items:center;gap:8px;min-height:40px;padding:6px 10px;border:1px solid transparent;border-radius:999px;background:#F7F6F2}",
      ".cmf-summary-key-row.is-current{border-color:#141413;background:#fff}",
      ".cmf-summary-key-title{min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px;color:#141413}",
      ".cmf-summary-using{flex:0 0 auto;padding:2px 8px;border-radius:999px;background:#141413;color:#FAF9F5;font-size:12px}",
      ".cmf-summary-hint,.cmf-summary-label{color:#5E5D59}",
      ".cmf-summary-area{margin:8px 0 0;padding:8px 10px;border-radius:12px;background:#fff}",
      ".cmf-summary-label{margin:0 0 4px;font-size:12px;font-weight:600}",
      ".cmf-summary-text{margin:0;max-height:4.5rem;overflow:auto;white-space:pre-wrap;word-break:break-word;font-size:13px;line-height:1.5;color:#141413}",
      ".cmf-summary-main [hidden]{display:none}",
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
