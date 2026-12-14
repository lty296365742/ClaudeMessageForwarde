# ClaudeMessageForwarde

ClaudeMessageForwarde 面向在 Windows 上使用 Claude Code、希望在手机或本机桌面窗口里处理审批的人。它把权限请求和问答转发到手机网页，以及本机一个 400×800 的桌面窗口。手机可以和电脑在同一局域网，也可以通过互联网访问单独部署的服务端。你点同意或拒绝之后，决定通过 Claude Code 官方的 PermissionRequest 钩子写回。

## 功能演示

Claude Code 出现权限或问答提示后，官方 PermissionRequest 钩子把请求交给 API。手机网页或桌面应用列出待处理项。你同意或拒绝后，决定再经这个钩子写回 Claude Code。

```mermaid
flowchart LR
  prompt["Claude Code 权限提示"] --> hook["PermissionRequest 钩子"]
  hook --> api["API"]
  api --> client["手机网页或桌面应用"]
  client --> back["决定经钩子写回"]
```

会话列表上的标记：

- 绿点：已绑定的窗口开着
- 红点：已绑定的窗口已关闭
- 灰点：尚未关联到本机窗口
- 黄色气泡：该会话有待审批

当前没有待审批时，列表底部会写「这个会话现在没有审批。」桌面窗口可以选择手动或自动关联，并发现本机上的 PowerShell 会话。

<table>
  <tr>
    <td align="center" valign="top" width="50%">
      <a href="docs/images/web-session-list.png"><img src="docs/images/web-session-list.png" alt="手机网页：已关联会话列表，含窗口状态点和待审批气泡" width="280"></a>
      <br>
      手机网页：已关联会话。底部提示当前没有审批。
    </td>
    <td align="center" valign="top" width="50%">
      <a href="docs/images/web-approval-question.png"><img src="docs/images/web-approval-question.png" alt="手机网页：AskUserQuestion 问答审批，底部为同意和拒绝" width="280"></a>
      <br>
      手机网页：AskUserQuestion 问答审批，可同意或拒绝。
    </td>
  </tr>
  <tr>
    <td align="center" valign="top" width="50%">
      <a href="docs/images/desktop-session-list.png"><img src="docs/images/desktop-session-list.png" alt="桌面应用：手动或自动关联、发现本机会话，以及已关联列表" width="280"></a>
      <br>
      桌面应用：手动 / 自动关联、发现本机会话，以及已关联列表。
    </td>
    <td align="center" valign="top" width="50%">
      <a href="docs/images/desktop-approval.png"><img src="docs/images/desktop-approval.png" alt="桌面应用：一次 Read 请求的审批，底部为同意和拒绝" width="280"></a>
      <br>
      桌面应用：一次 Read 请求的审批，可同意或拒绝。
    </td>
  </tr>
</table>

## 主要特性

- 手机网页和桌面应用登录同一套账号，处理同一批审批。
- 工具权限（例如 Read）和问答审批（AskUserQuestion）都可以同意或拒绝。
- 桌面应用可以手动或自动关联本机 PowerShell 窗口，先发现再关联所选会话，也可以删除已有关联。删除只取消关联，不会同意或拒绝仍在等待的审批。
- 绿点、红点、灰点分别表示绑定窗口开着、已关闭、尚未关联到本机窗口。黄色气泡表示该会话有待审批。
- 决定经官方 PermissionRequest 钩子写回。钩子失败时配置为 `onFailure: "block"`。

## 快速开始

先选定一种场景，再只按该场景操作。两种场景都使用 Node.js 22，不要使用 Node.js 24。`start-api.bat` 和 `start-web.bat` 会优先查找同目录下的 `node-v22.23.5-win-x64\node.exe` 或 `node-v22-win-x64\node.exe`。系统 PATH 里的 Node 只有主版本是 22 时才会被使用。本仓库不附带 Node。

逐步说明见 [部署说明.md](部署说明.md)。局域网对应其中第 1–7 节，互联网对应「互联网（服务器部署服务端）」。

### 局域网（本地部署）

API 和网页跑在同一台正在运行 Claude Code 的 Windows 电脑上。手机和这台电脑必须在同一个局域网。

1. 在 `api/` 中运行 `start-api.bat`。API 监听 `0.0.0.0:8787`。在这台电脑上访问 `http://127.0.0.1:8787`。
2. 在 `web/` 中运行 `start-web.bat`。网页监听 `0.0.0.0:43123`。这个脚本只在电脑上运行。
3. 需要桌面端时，启动已安装的 ClaudeMessageForwarde。发布默认的「服务器」是 `http://116.62.231.3:8787`。本机调试时，在登录页改成 `http://127.0.0.1:8787`。
4. 在手机浏览器打开这台电脑的局域网地址，端口为 `43123`，形如 `http://<电脑局域网IPv4>:43123`。地址以电脑当前的局域网 IPv4 为准，可在电脑上用 `ipconfig` 查看。

不要在手机上打开 `127.0.0.1`。该地址指向手机自己，打不开电脑上的页面，也连不上电脑上的 API。

手机访问时，把 API 指到电脑的局域网地址。发布用的 `web/web/cmf-config.json` 里 `apiBase` 默认是 `http://116.62.231.3:8787`。本机调试时，把 `apiBase` 改成 `http://127.0.0.1:8787`，或打开 `http://127.0.0.1:43123/?api=http://127.0.0.1:8787`。手机则修改 `apiBase`，或在页面地址后加上 `?api=http://<电脑局域网IPv4>:8787`。

### 互联网（服务器部署服务端）

API 在阿里云上：`http://116.62.231.3:8787`。手机网页在 `http://116.62.231.3:8790/`。Windows 电脑上只打开桌面应用，不必运行 `start-api.bat`。Claude Code 和 PermissionRequest 钩子仍在这台 Windows 电脑上，它必须能访问这个 API。

1. 手机浏览器打开 `http://116.62.231.3:8790/`。发布用的 `web/web/cmf-config.json` 里 `apiBase` 默认是 `http://116.62.231.3:8787`。浏览器若已经保存过别的 API 地址，用 `http://116.62.231.3:8790/?api=http://116.62.231.3:8787` 打开一次。不要使用 `127.0.0.1`。
2. 在 Windows 电脑上打开桌面应用。没有保存过服务器地址时，登录页的「服务器」是 `http://116.62.231.3:8787`，直接登录。已经保存过的地址会继续使用。钩子没有单独的地址项，它使用桌面应用保存的这个地址。
3. 只有在本机调试时，才把「服务器」或 `?api=` 改成 `http://127.0.0.1:8787`，并在这台电脑上运行 `api/start-api.bat`。

## 仓库结构

| 目录 | 内容 |
| --- | --- |
| `api/` | Fastify API，使用 SQLite 保存账号与审批记录。入口是 `api/server.cjs`，用 `api/start-api.bat` 启动。 |
| `web/` | Next.js 静态导出（`web/web/`）以及小型静态文件服务器 `web/web-server.cjs`，用 `web/start-web.bat` 启动。 |
| `desktop/` | Electron 0.3.0。主进程在 `desktop/electron/`，界面在 `desktop/dist/`。桌面应用默认连接 `http://116.62.231.3:8787`。 |
| `hooks/` | PowerShell PermissionRequest 钩子 `hooks/cmf-permission-request.ps1`，以及注册模块 `hooks/register-hook.cjs`。 |
| `docs/images/` | 上文功能演示使用的截图。 |

## 钩子

Claude Code 在用户目录下的 `.claude/settings.json` 里把本项目注册为 `PermissionRequest` 钩子。钩子命令失败时配置为 `onFailure: "block"`。钩子连不上 API 时，这次权限请求会被拦住，而不会被自动放行。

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
