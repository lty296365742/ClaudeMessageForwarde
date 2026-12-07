# ClaudeMessageForwarde

把 Claude Code 的权限与审批请求，从一台 Windows 电脑转发到手机优先的网页，以及本机桌面应用上处理。你在网页或桌面端做出的决定，通过 Claude Code 官方的 PermissionRequest 钩子写回，而不是在电脑上模拟点击。

手机与电脑在同一局域网时，可以用手机浏览器完成审批。

## 仓库结构

| 目录 | 内容 |
| --- | --- |
| `api/` | Fastify API，使用 SQLite 保存账号与审批记录。入口是 `api/server.cjs`，用 `api/start-api.bat` 启动。 |
| `web/` | Next.js 静态导出（`web/web/`）以及小型静态文件服务器 `web/web-server.cjs`，用 `web/start-web.bat` 启动。 |
| `desktop/` | Electron 0.3.0。主进程在 `desktop/electron/`，界面在 `desktop/dist/`。桌面应用连接本机 API。 |
| `hooks/` | PowerShell PermissionRequest 钩子 `hooks/cmf-permission-request.ps1`，以及注册模块 `hooks/register-hook.cjs`。 |

## 本地运行

在 Windows 上使用便携 Node.js 22，不要使用 Node.js 24。`start-api.bat` 和 `start-web.bat` 会优先查找同目录下的 `node-v22.23.5-win-x64\node.exe` 或 `node-v22-win-x64\node.exe`。系统 PATH 里的 Node 只有主版本是 22 时才会被使用。本仓库不附带 Node。

建议顺序：

1. 在 `api/` 中运行 `start-api.bat`。API 监听 `0.0.0.0:8787`。在这台电脑上访问 `http://127.0.0.1:8787`。
2. 在 `web/` 中运行 `start-web.bat`。网页监听 `0.0.0.0:43123`。这个脚本只在电脑上运行。
3. 需要桌面端时，启动已安装的 ClaudeMessageForwarde。桌面应用默认连接本机 API `http://127.0.0.1:8787`。
4. 手机和电脑连到同一个网络。在手机浏览器打开这台电脑的局域网地址，端口为 `43123`，形如 `http://<电脑局域网IPv4>:43123`。地址以电脑当前的局域网 IPv4 为准，可在电脑上用 `ipconfig` 查看。

不要在手机上打开 `127.0.0.1`。该地址指向手机自己，打不开电脑上的页面，也连不上电脑上的 API。

手机访问时，把 API 指到电脑的局域网地址。可以修改 `web/web/cmf-config.json` 里的 `apiBase`，或在页面地址后加上 `?api=http://<电脑局域网IPv4>:8787`。电脑本机浏览器可以继续使用默认的 `http://127.0.0.1:8787`。

更完整的 Windows 部署步骤见 [部署说明.md](部署说明.md)。

## 钩子

Claude Code 在用户目录下的 `.claude/settings.json` 里把本项目注册为 `PermissionRequest` 钩子。钩子命令失败时配置为 `onFailure: "block"`。钩子连不上本机 API 时，这次权限请求会被拦住，而不会被自动放行。

注册后的结构如下。脚本路径以本机实际写入的位置为准：

```json
{
  "hooks": {
    "PermissionRequest": [
      {
        "matcher": "*",
        "hooks": [
          {
            "type": "command",
            "command": "& '<用户目录>\\.claude\\hooks\\cmf-permission-request.ps1'",
            "shell": "powershell",
            "timeout": 1800,
            "onFailure": "block"
          }
        ]
      }
    ]
  }
}
```

全新电脑可以用 `hooks/register-hook.cjs` 只合并这一项。已经在正常工作的钩子不要重写，也不要整份粘贴替换 `settings.json`。步骤见 [部署说明.md](部署说明.md)。

## 密钥

复制 `api/cmf.env.example`，在本机填写一个只属于这台电脑的 `JWT_SECRET`（足够长的随机十六进制字符串）。真实文件放在 `api/data/cmf.env`。`start-api.bat` 在首次启动且该文件不存在时，会自动生成随机密钥和数据库。

不要提交真实的 `cmf.env`。不要把密钥、演示密码或 `ANTHROPIC_AUTH_TOKEN` 写进仓库。已有环境里的 `data\cmf.env` 不要轮换，也不要从另一台电脑拷贝过来。

`.gitignore` 已忽略 `node_modules/`、`data/`、真实 `cmf.env`、`*.exe`、`*.asar`、SSH 密钥和 `session.json`。
