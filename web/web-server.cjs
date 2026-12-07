const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const host = process.env.HOST || "0.0.0.0";
const port = Number(process.env.PORT || 43123);
const root = path.join(__dirname, "web");
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".map": "application/json; charset=utf-8",
};
const server = http.createServer((req, res) => {
  const url = new URL(req.url || "/", "http://127.0.0.1");
  let pathname = decodeURIComponent(url.pathname);
  if (pathname.endsWith("/")) pathname += "index.html";
  const file = path.resolve(root, "." + pathname);
  if (file !== root && !file.startsWith(root + path.sep)) {
    res.writeHead(403); res.end("Forbidden"); return;
  }
  fs.readFile(file, (error, body) => {
    if (error) { res.writeHead(404, {"content-type":"text/plain; charset=utf-8"}); res.end("Not found"); return; }
    const type = types[path.extname(file).toLowerCase()] || "application/octet-stream";
    res.writeHead(200, {"content-type": type, "cache-control": "no-cache"});
    res.end(body);
  });
});
server.listen(port, host, () => console.log("ClaudeMessageForwarde web http://127.0.0.1:" + port));
