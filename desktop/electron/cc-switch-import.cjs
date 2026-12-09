"use strict";

// Optional one-shot read of %USERPROFILE%\.cc-switch\cc-switch.db.
// Called only from the desktop import button, never when a window opens.
// The server and the web app do not use this module.

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const PROVIDER_URLS = {
  kimi: "https://api.moonshot.cn/v1/chat/completions",
  qwen: "https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions",
  deepseek: "https://api.deepseek.com/chat/completions",
  GLM: "https://open.bigmodel.cn/api/paas/v4/chat/completions",
};

const REASONS = {
  missing: "CC Switch 库不存在或路径已改变",
  unreadable: "CC Switch 库无法读取",
  schema: "CC Switch 库结构无法解析",
  empty: "没有可导入的 kimi、qwen、deepseek 或 GLM 条目",
};

function defaultCcSwitchPath() {
  const home = process.env.USERPROFILE || os.homedir();
  return path.join(home, ".cc-switch", "cc-switch.db");
}

function readCcSwitchOnce(filePath) {
  const target = filePath || defaultCcSwitchPath();
  try {
    return readDatabase(target);
  } catch (error) {
    const code = error && error.code;
    if (code === "ENOENT") return fail(REASONS.missing);
    if (code === "EACCES" || code === "EPERM" || code === "EBUSY" || code === "EISDIR") return fail(REASONS.unreadable);
    return fail(REASONS.schema);
  }
}

function fail(reason) {
  return { ok: false, entries: [], skipped: 0, reason };
}

function readDatabase(filePath) {
  const main = fs.readFileSync(filePath);
  if (main.length < 100 || main.subarray(0, 16).toString("utf8") !== "SQLite format 3\u0000") return fail(REASONS.schema);
  let pageSize = main.readUInt16BE(16);
  if (pageSize === 1) pageSize = 65536;
  if (pageSize < 512) return fail(REASONS.schema);
  const pages = new Map();
  const filePages = Math.floor(main.length / pageSize);
  for (let index = 1; index <= filePages; index += 1) {
    const start = (index - 1) * pageSize;
    pages.set(index, Buffer.from(main.subarray(start, start + pageSize)));
  }
  applyWal(`${filePath}-wal`, pages, pageSize);
  const headerPage = pages.get(1);
  if (!headerPage) return fail(REASONS.schema);
  const reserved = headerPage[20] || 0;
  const encoding = headerPage.readUInt32BE(56);
  if (encoding !== 1) return fail(REASONS.schema);
  let master;
  try {
    master = readTable(pages, 1, pageSize, reserved);
  } catch {
    return fail(REASONS.schema);
  }
  const table = master.find((row) => String(row.type || "").toLowerCase() === "table" && String(row.name || "").toLowerCase() === "providers");
  if (!table || !table.sql || !Number(table.rootpage)) return fail(REASONS.schema);
  const columns = columnNames(String(table.sql));
  const configIndex = columns.indexOf("settings_config");
  if (configIndex < 0) return fail(REASONS.schema);
  const nameIndex = columns.indexOf("name");
  const notesIndex = columns.indexOf("notes");
  let rows;
  try {
    rows = readTable(pages, Number(table.rootpage), pageSize, reserved);
  } catch {
    return fail(REASONS.schema);
  }
  const entries = [];
  let skipped = 0;
  for (const row of rows) {
    const values = row.values || [];
    const mapped = mapSettingsConfig(nameIndex >= 0 ? values[nameIndex] : "", notesIndex >= 0 ? values[notesIndex] : "", values[configIndex]);
    if (!mapped) {
      skipped += 1;
      continue;
    }
    entries.push(mapped);
  }
  return {
    ok: true,
    entries,
    skipped,
    reason: entries.length ? "" : REASONS.empty,
  };
}

function mapSettingsConfig(name, notes, raw) {
  let parsed = raw;
  if (typeof raw === "string") {
    try {
      parsed = JSON.parse(raw);
    } catch {
      return null;
    }
  }
  if (!parsed || typeof parsed !== "object") return null;
  const pairs = [];
  flattenStrings(parsed, pairs);
  const apiKey = pick(pairs, ["anthropic_api_key", "anthropic_auth_token", "openai_api_key", "api_key", "apiKey", "key", "token"]);
  if (!apiKey || apiKey.length < 8 || apiKey.length > 4000) return null;
  const modelName = pick(pairs, ["anthropic_model", "openai_model", "model_name", "modelName", "model"]);
  const model = modelName && !/^https?:\/\//i.test(modelName) ? modelName.slice(0, 120) : "";
  const extractedUrl = pick(pairs, ["anthropic_base_url", "openai_base_url", "base_url", "baseUrl", "request_url", "endpoint", "url"]);
  const provider = detectProvider([name, notes, extractedUrl, model, JSON.stringify(parsed)]);
  if (!provider) return null;
  let requestUrl = PROVIDER_URLS[provider];
  if (extractedUrl && /^https?:\/\//i.test(extractedUrl)) {
    try {
      const url = new URL(extractedUrl);
      if (url.protocol === "http:" || url.protocol === "https:") {
        url.username = "";
        url.password = "";
        requestUrl = url.toString();
      }
    } catch {
      requestUrl = PROVIDER_URLS[provider];
    }
  }
  return {
    provider,
    note: buildNote(name, notes),
    requestUrl,
    apiKey,
    modelName: model,
  };
}

function detectProvider(parts) {
  const blob = parts.filter(Boolean).join("\n").toLowerCase();
  if (/moonshot|\bkimi\b|kimi-/.test(blob)) return "kimi";
  if (/dashscope|\bqwen\b|qwen-/.test(blob)) return "qwen";
  if (/deepseek/.test(blob)) return "deepseek";
  if (/bigmodel|zhipu|智谱|\bglm\b|glm-/.test(blob)) return "GLM";
  return null;
}

function buildNote(name, notes) {
  const primary = clean(name);
  const extra = clean(notes);
  const note = primary && extra && primary !== extra ? `${primary} ${extra}` : primary || extra || "";
  return [...note].slice(0, 200).join("");
}

function clean(value) {
  return String(value ?? "").replace(/[\u0000-\u001F]/g, " ").replace(/\s+/g, " ").trim();
}

function flattenStrings(value, out) {
  if (typeof value === "string") return;
  if (Array.isArray(value)) {
    value.forEach((item) => flattenStrings(item, out));
    return;
  }
  if (!value || typeof value !== "object") return;
  for (const [key, child] of Object.entries(value)) {
    if (typeof child === "string") out.push([key, child]);
    else flattenStrings(child, out);
  }
}

function pick(pairs, names) {
  for (const name of names) {
    const wanted = normalizeKey(name);
    const found = pairs.find(([key, value]) => normalizeKey(key) === wanted && String(value).trim());
    if (found) return String(found[1]).trim();
  }
  return "";
}

function normalizeKey(value) {
  return String(value || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

function columnNames(sql) {
  const open = sql.indexOf("(");
  const close = sql.lastIndexOf(")");
  if (open < 0 || close <= open) return [];
  const body = sql.slice(open + 1, close);
  const parts = [];
  let depth = 0;
  let current = "";
  for (const char of body) {
    if (char === "(") depth += 1;
    else if (char === ")" && depth > 0) depth -= 1;
    if (char === "," && depth === 0) {
      parts.push(current);
      current = "";
    } else current += char;
  }
  if (current.trim()) parts.push(current);
  return parts.map((part) => {
    const match = part.trim().match(/^(?:"([^"]+)"|`([^`]+)`|\[([^\]]+)\]|([A-Za-z_][A-Za-z0-9_]*))/);
    return match ? String(match[1] || match[2] || match[3] || match[4]).toLowerCase() : "";
  }).filter(Boolean);
}

function readTable(pages, rootPage, pageSize, reserved) {
  const rows = [];
  const seen = new Set();
  function walk(pageNo, depth) {
    if (!pageNo || depth > 64 || seen.has(pageNo)) return;
    seen.add(pageNo);
    const page = pages.get(pageNo);
    if (!page) throw new Error("missing page");
    const header = pageNo === 1 ? 100 : 0;
    const type = page[header];
    const cellCount = page.readUInt16BE(header + 3);
    if (type === 0x05) {
      for (let index = 0; index < cellCount; index += 1) {
        const pointer = page.readUInt16BE(header + 12 + index * 2);
        walk(page.readUInt32BE(pointer), depth + 1);
      }
      walk(page.readUInt32BE(header + 8), depth + 1);
      return;
    }
    if (type !== 0x0d) throw new Error("not a table page");
    for (let index = 0; index < cellCount; index += 1) {
      const pointer = page.readUInt16BE(header + 8 + index * 2);
      rows.push(readLeaf(page, pointer, pages, pageSize, reserved));
    }
  }
  walk(rootPage, 0);
  return rows.map((row) => ({ ...recordObject(row.values), values: row.values, rowid: row.rowid }));
}

function recordObject(values) {
  return {
    type: values[0],
    name: values[1],
    tbl_name: values[2],
    rootpage: values[3],
    sql: values[4],
  };
}

function readLeaf(page, offset, pages, pageSize, reserved) {
  const size = readVarint(page, offset);
  const rowid = readVarint(page, offset + size.bytes);
  const payloadBytes = numberOf(size.value);
  const local = localPayload(payloadBytes, pageSize, reserved);
  const start = offset + size.bytes + rowid.bytes;
  if (start + local > page.length) throw new Error("cell overflow");
  let payload = page.subarray(start, start + local);
  if (local < payloadBytes) {
    const next = page.readUInt32BE(start + local);
    const rest = readOverflow(pages, next, pageSize, payloadBytes - local);
    payload = Buffer.concat([payload, rest]);
  }
  return { rowid: numberOf(rowid.value), values: parseRecord(payload) };
}

function localPayload(payloadBytes, pageSize, reserved) {
  const usable = pageSize - reserved;
  const maxLocal = usable - 35;
  if (payloadBytes <= maxLocal) return payloadBytes;
  const minLocal = Math.floor(((usable - 12) * 32) / 255) - 23;
  const spilled = minLocal + ((payloadBytes - minLocal) % (usable - 4));
  return spilled <= maxLocal ? spilled : minLocal;
}

function readOverflow(pages, pageNo, pageSize, remaining) {
  const chunks = [];
  let left = remaining;
  let guard = 0;
  while (left > 0 && pageNo && guard < 10000) {
    const page = pages.get(pageNo);
    if (!page) throw new Error("overflow missing");
    const next = page.readUInt32BE(0);
    const take = Math.min(left, pageSize - 4);
    chunks.push(Buffer.from(page.subarray(4, 4 + take)));
    left -= take;
    pageNo = next;
    guard += 1;
  }
  if (left > 0) throw new Error("overflow short");
  return Buffer.concat(chunks);
}

function parseRecord(payload) {
  const header = readVarint(payload, 0);
  const headerSize = numberOf(header.value);
  const types = [];
  let cursor = header.bytes;
  while (cursor < headerSize) {
    const serial = readVarint(payload, cursor);
    types.push(numberOf(serial.value));
    cursor += serial.bytes;
  }
  const values = [];
  for (const serial of types) {
    const read = readSerial(payload, cursor, serial);
    values.push(read.value);
    cursor += read.bytes;
  }
  return values;
}

function readSerial(buffer, offset, serial) {
  if (serial === 0) return { value: null, bytes: 0 };
  if (serial === 8) return { value: 0, bytes: 0 };
  if (serial === 9) return { value: 1, bytes: 0 };
  if (serial >= 12 && serial % 2 === 0) return readBlob(buffer, offset, (serial - 12) / 2);
  if (serial >= 13 && serial % 2 === 1) return readText(buffer, offset, (serial - 13) / 2);
  const sizes = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 8, 7: 8 };
  const bytes = sizes[serial];
  if (!bytes) throw new Error("serial");
  if (serial === 7) return { value: buffer.readDoubleBE(offset), bytes };
  return { value: readSigned(buffer, offset, bytes), bytes };
}

function readBlob(buffer, offset, length) {
  return { value: Buffer.from(buffer.subarray(offset, offset + length)), bytes: length };
}

function readText(buffer, offset, length) {
  return { value: buffer.subarray(offset, offset + length).toString("utf8"), bytes: length };
}

function readSigned(buffer, offset, bytes) {
  let value = 0n;
  for (let index = 0; index < bytes; index += 1) value = (value << 8n) | BigInt(buffer[offset + index]);
  const sign = 1n << BigInt(bytes * 8 - 1);
  if (value & sign) value -= 1n << BigInt(bytes * 8);
  const number = Number(value);
  return Number.isSafeInteger(number) ? number : Number(value);
}

function readVarint(buffer, offset) {
  let value = 0n;
  for (let index = 0; index < 8; index += 1) {
    if (offset + index >= buffer.length) throw new Error("varint");
    const byte = buffer[offset + index];
    value = (value << 7n) | BigInt(byte & 0x7f);
    if ((byte & 0x80) === 0) return { value, bytes: index + 1 };
  }
  if (offset + 8 >= buffer.length) throw new Error("varint");
  value = (value << 8n) | BigInt(buffer[offset + 8]);
  return { value, bytes: 9 };
}

function numberOf(value) {
  const number = Number(value);
  if (!Number.isSafeInteger(number)) throw new Error("integer");
  return number;
}

function applyWal(walPath, pages, fallbackPageSize) {
  if (!fs.existsSync(walPath)) return;
  let wal;
  try {
    wal = fs.readFileSync(walPath);
  } catch (error) {
    if (error && (error.code === "EACCES" || error.code === "EPERM" || error.code === "EBUSY")) throw error;
    return;
  }
  if (wal.length < 32) return;
  const magic = wal.readUInt32BE(0);
  const little = magic === 0x377f0682;
  if (!little && magic !== 0x377f0683) return;
  const pageSize = wal.readUInt32BE(8) || fallbackPageSize;
  const salt1 = wal.readUInt32BE(16);
  const salt2 = wal.readUInt32BE(20);
  const header = checksum(wal.subarray(0, 24), 0, 0, little);
  if (header[0] !== wal.readUInt32BE(24) || header[1] !== wal.readUInt32BE(28)) return;
  let s1 = header[0];
  let s2 = header[1];
  const frameSize = 24 + pageSize;
  let offset = 32;
  const pending = new Map();
  while (offset + frameSize <= wal.length) {
    if (wal.readUInt32BE(offset + 8) !== salt1 || wal.readUInt32BE(offset + 12) !== salt2) break;
    const pageNo = wal.readUInt32BE(offset);
    const dbSize = wal.readUInt32BE(offset + 4);
    const next = checksum(wal.subarray(offset, offset + 8), s1, s2, little, wal.subarray(offset + 24, offset + 24 + pageSize));
    if (next[0] !== wal.readUInt32BE(offset + 16) || next[1] !== wal.readUInt32BE(offset + 20)) break;
    s1 = next[0];
    s2 = next[1];
    if (pageNo > 0) pending.set(pageNo, Buffer.from(wal.subarray(offset + 24, offset + 24 + pageSize)));
    if (dbSize > 0) {
      for (const [number, body] of pending) {
        if (number <= dbSize) pages.set(number, body);
      }
      for (const number of [...pages.keys()]) {
        if (number > dbSize) pages.delete(number);
      }
      pending.clear();
    }
    offset += frameSize;
  }
}

function checksum(first, s1, s2, little, second) {
  const parts = second ? [first, second] : [first];
  for (const part of parts) {
    for (let offset = 0; offset + 8 <= part.length; offset += 8) {
      const x0 = little ? part.readUInt32LE(offset) : part.readUInt32BE(offset);
      const x1 = little ? part.readUInt32LE(offset + 4) : part.readUInt32BE(offset + 4);
      s1 = (s1 + x0 + s2) >>> 0;
      s2 = (s2 + x1 + s1) >>> 0;
    }
  }
  return [s1 >>> 0, s2 >>> 0];
}

module.exports = {
  defaultCcSwitchPath,
  readCcSwitchOnce,
  mapSettingsConfig,
  PROVIDER_URLS,
  REASONS,
};
