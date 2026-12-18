const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const COMPUTER_ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._:-]{7,127}$/;

function validComputerId(value) {
  return typeof value === "string" && COMPUTER_ID_PATTERN.test(value);
}

function readComputerId(file) {
  try {
    const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
    if (parsed && validComputerId(parsed.computerId)) return parsed.computerId;
  } catch {
    return null;
  }
  return null;
}

function writeComputerFile(file, computerId, hostname) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const temporary = `${file}.tmp`;
  const body = JSON.stringify({
    computerId,
    hostname: typeof hostname === "string" ? hostname : "",
  });
  fs.writeFileSync(temporary, body);
  fs.renameSync(temporary, file);
}

function loadOrCreateComputerId(files, hostname) {
  const list = Array.isArray(files) ? files.filter((file) => typeof file === "string" && file) : [];
  let computerId = null;
  for (const file of list) {
    computerId = readComputerId(file);
    if (computerId) break;
  }
  if (!computerId) computerId = crypto.randomUUID();
  for (const file of list) {
    try {
      writeComputerFile(file, computerId, hostname);
    } catch {
      // A mirror path must not block the install id already stored elsewhere.
    }
  }
  return computerId;
}

function localDiscoveryPins(windows, computerId) {
  if (!validComputerId(computerId)) return [];
  return (Array.isArray(windows) ? windows : [])
    .filter((row) => row && row.computerId === computerId)
    .map((row) => ({
      hwnd: row.hostHwnd,
      pid: row.pid,
      claudePid: row.claudePid,
    }))
    .filter((row) => Number.isInteger(row.hwnd) && row.hwnd > 0 && (Number.isInteger(row.pid) || Number.isInteger(row.claudePid)));
}

module.exports = {
  COMPUTER_ID_PATTERN,
  validComputerId,
  readComputerId,
  loadOrCreateComputerId,
  localDiscoveryPins,
};
