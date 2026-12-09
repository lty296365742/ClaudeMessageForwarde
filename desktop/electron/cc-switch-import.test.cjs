"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const { DatabaseSync } = require("node:sqlite");
const { defaultCcSwitchPath, readCcSwitchOnce, mapSettingsConfig, REASONS } = require("./cc-switch-import.cjs");

function tempDir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), "cc-switch-"));
}

test("default path is the user profile cc-switch database", () => {
  const previous = process.env.USERPROFILE;
  process.env.USERPROFILE = path.join(os.tmpdir(), "profile-user");
  try {
    assert.equal(defaultCcSwitchPath(), path.join(process.env.USERPROFILE, ".cc-switch", "cc-switch.db"));
  } finally {
    if (previous === undefined) delete process.env.USERPROFILE;
    else process.env.USERPROFILE = previous;
  }
});

test("maps settings_config and ignores unrelated providers", () => {
  const kimi = mapSettingsConfig("Kimi", "办公", {
    env: {
      ANTHROPIC_API_KEY: "sk-kimi-secret-value",
      ANTHROPIC_BASE_URL: "https://api.moonshot.cn/v1",
      ANTHROPIC_MODEL: "moonshot-v1-8k",
    },
  });
  assert.equal(kimi.provider, "kimi");
  assert.equal(kimi.modelName, "moonshot-v1-8k");
  assert.equal(kimi.note, "Kimi 办公");
  assert.equal(mapSettingsConfig("Other", "", { env: { OPENAI_API_KEY: "sk-unknown-provider-key", OPENAI_BASE_URL: "https://example.com" } }), null);
  const glm = mapSettingsConfig("智谱", "", { env: { ANTHROPIC_AUTH_TOKEN: "sk-glm-secret-value", ANTHROPIC_BASE_URL: "https://open.bigmodel.cn/api/paas/v4", ANTHROPIC_MODEL: "glm-4-flash" } });
  assert.equal(glm.provider, "GLM");
});

test("reads a checkpointed database, a live WAL database, and failure reasons", () => {
  const dir = tempDir();
  const file = path.join(dir, "cc-switch.db");
  const db = new DatabaseSync(file);
  db.exec("PRAGMA journal_mode=WAL");
  db.exec(`CREATE TABLE providers (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    settings_config TEXT NOT NULL,
    notes TEXT
  )`);
  const big = {
    env: {
      ANTHROPIC_API_KEY: "sk-kimi-secret-value",
      ANTHROPIC_BASE_URL: "https://api.moonshot.cn/v1",
      ANTHROPIC_MODEL: "moonshot-v1-8k",
    },
    pad: "y".repeat(12000),
  };
  db.prepare("INSERT INTO providers (id, name, settings_config, notes) VALUES (?, ?, ?, ?)").run("1", "Kimi 主账号", JSON.stringify(big), "办公");
  db.prepare("INSERT INTO providers (id, name, settings_config, notes) VALUES (?, ?, ?, ?)").run("2", "Other", JSON.stringify({ env: { OPENAI_API_KEY: "sk-unknown-provider-key", OPENAI_BASE_URL: "https://example.com/v1" } }), "");
  db.prepare("INSERT INTO providers (id, name, settings_config, notes) VALUES (?, ?, ?, ?)").run("3", "Deep", JSON.stringify({ env: { ANTHROPIC_AUTH_TOKEN: "sk-deep-secret-value", ANTHROPIC_BASE_URL: "https://api.deepseek.com", ANTHROPIC_MODEL: "deepseek-chat" } }), "");
  const live = readCcSwitchOnce(file);
  assert.equal(live.ok, true);
  assert.deepEqual(live.entries.map((entry) => entry.provider), ["kimi", "deepseek"]);
  assert.equal(live.skipped, 1);
  assert.equal(live.entries[0].apiKey, "sk-kimi-secret-value");
  db.close();
  const closed = readCcSwitchOnce(file);
  assert.equal(closed.ok, true);
  assert.deepEqual(closed.entries.map((entry) => entry.provider), ["kimi", "deepseek"]);

  assert.equal(readCcSwitchOnce(path.join(dir, "missing.db")).reason, REASONS.missing);
  fs.writeFileSync(path.join(dir, "bad.db"), Buffer.from("not a database"));
  assert.equal(readCcSwitchOnce(path.join(dir, "bad.db")).reason, REASONS.schema);
  assert.equal(readCcSwitchOnce(dir).reason, REASONS.unreadable);
  const schema = path.join(dir, "schema.db");
  const other = new DatabaseSync(schema);
  other.exec("CREATE TABLE providers (id TEXT, name TEXT)");
  other.close();
  assert.equal(readCcSwitchOnce(schema).reason, REASONS.schema);
  fs.rmSync(dir, { recursive: true, force: true });
});
