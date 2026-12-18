const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const HOOK_SOURCE = String.raw`
$ErrorActionPreference = 'Stop'
$stdin = [Console]::OpenStandardInput()
$memory = New-Object System.IO.MemoryStream
$stdin.CopyTo($memory)
$bytes = $memory.ToArray()
$offset = 0
if ($bytes.Length -ge 3 -and $bytes[0] -eq 0xEF -and $bytes[1] -eq 0xBB -and $bytes[2] -eq 0xBF) {
  $offset = 3
}
$utf8 = New-Object System.Text.UTF8Encoding $false
$raw = $utf8.GetString($bytes, $offset, $bytes.Length - $offset).TrimStart([char]0xFEFF)
if ([string]::IsNullOrWhiteSpace($raw)) { exit 1 }
$call = $raw | ConvertFrom-Json
if ($null -eq $call.tool_name) { exit 1 }

$sessionCandidates = @(
  (Join-Path $env:APPDATA 'ClaudeMessageForwarde\session.json'),
  (Join-Path $env:APPDATA '@cmf\desktop\session.json')
)
$session = $null
foreach ($candidate in $sessionCandidates) {
  if (-not (Test-Path -LiteralPath $candidate)) { continue }
  try {
    $parsed = $utf8.GetString([System.IO.File]::ReadAllBytes($candidate)) | ConvertFrom-Json
    if (-not [string]::IsNullOrWhiteSpace($parsed.token) -and -not [string]::IsNullOrWhiteSpace($parsed.serverUrl)) {
      $session = $parsed
      break
    }
  } catch { }
}
if ($null -eq $session) { exit 1 }

$computerId = $null
$computerName = $null
$computerCandidates = @(
  (Join-Path $env:APPDATA 'ClaudeMessageForwarde\computer.json'),
  (Join-Path $env:APPDATA '@cmf\desktop\computer.json')
)
foreach ($candidate in $computerCandidates) {
  if (-not (Test-Path -LiteralPath $candidate)) { continue }
  try {
    $computer = $utf8.GetString([System.IO.File]::ReadAllBytes($candidate)) | ConvertFrom-Json
    if (-not [string]::IsNullOrWhiteSpace($computer.computerId)) {
      $computerId = [string]$computer.computerId
      if (-not [string]::IsNullOrWhiteSpace($computer.hostname)) { $computerName = [string]$computer.hostname }
      break
    }
  } catch { }
}

$toolName = [string]$call.tool_name
$deniedByRule = $false
$settingsPath = Join-Path $env:USERPROFILE '.claude\settings.json'
if (Test-Path -LiteralPath $settingsPath) {
  try {
    $settings = $utf8.GetString([System.IO.File]::ReadAllBytes($settingsPath)) | ConvertFrom-Json
    if ($settings.permissions -and $settings.permissions.deny) {
      foreach ($rule in @($settings.permissions.deny)) {
        if ([string]$rule -eq $toolName -or [string]$rule -eq ($toolName + '(*)')) { $deniedByRule = $true }
      }
    }
  } catch { }
}

$requestId = [guid]::NewGuid().ToString('N')
$body = @{
  requestId = $requestId
  toolName = $toolName
  toolInput = $(if ($null -eq $call.tool_input) { @{} } else { $call.tool_input })
  timeoutSeconds = 1800
  deniedByRule = [bool]$deniedByRule
}
if ($call.session_id) { $body.sessionId = [string]$call.session_id }
if ($computerId) { $body.computerId = $computerId }
if ($computerName) { $body.hostname = $computerName }

# Walk parents from this hook process the same way desktop discovery walks
# from Claude: shell (powershell/pwsh/cmd), then Windows Terminal host.
# Failures are ignored so the request still posts and can show as unassociated.
try {
  $procs = @(Get-CimInstance Win32_Process | Select-Object ProcessId, ParentProcessId, Name, CommandLine)
  $byId = @{}
  foreach ($proc in $procs) { $byId[[int]$proc.ProcessId] = $proc }
  function Test-CmfClaudeProcess([string]$name, [string]$command) {
    if ($name -match '^(?i)claude(\.exe)?$') { return $true }
    if (-not $command) { return $false }
    if ($command -match '(?i)claude-code') { return $true }
    if ($command -match '(?i)@anthropic-ai/claude-code') { return $true }
    if ($command -match '(?i)(^|\s)claude(\.exe)?(\s|$)') { return $true }
    return $false
  }
  function Get-CmfShellKind([string]$name) {
    if ($name -match '^(?i)(powershell|pwsh)(\.exe)?$') { return 'powershell' }
    if ($name -match '^(?i)cmd(\.exe)?$') { return 'cmd' }
    return $null
  }
  $self = $byId[[int]$PID]
  $claude = $null
  $cursor = $self
  for ($hop = 0; $hop -lt 16 -and $cursor; $hop++) {
    if (Test-CmfClaudeProcess ([string]$cursor.Name) ([string]$cursor.CommandLine)) {
      $claude = $cursor
      break
    }
    $cursor = $byId[[int]$cursor.ParentProcessId]
  }
  if ($claude) { $body.claudePid = [int]$claude.ProcessId }
  $origin = $claude
  if (-not $origin) { $origin = $self }
  $shell = $null
  $cursor = $origin
  for ($hop = 0; $hop -lt 12 -and $cursor; $hop++) {
    $parent = $byId[[int]$cursor.ParentProcessId]
    if (-not $parent) { break }
    $kind = Get-CmfShellKind ([string]$parent.Name)
    if ($kind) { $shell = $parent; break }
    $cursor = $parent
  }
  if ($shell) {
    $body.pid = [int]$shell.ProcessId
    $hostKind = 'console'
    $hostPid = [int]$shell.ProcessId
    $walk = $shell
    for ($hop = 0; $hop -lt 12 -and $walk; $hop++) {
      if (([string]$walk.Name) -match '^(?i)WindowsTerminal(\.exe)?$') {
        $hostKind = 'windowsterminal'
        $hostPid = [int]$walk.ProcessId
      }
      $walk = $byId[[int]$walk.ParentProcessId]
    }
    $body.hostKind = $hostKind
    $body.hostPid = [int]$hostPid
  }
} catch { }

$summary = ''
if ($call.tool_input -and $call.tool_input.description) { $summary = [string]$call.tool_input.description }
elseif ($call.tool_input -and $call.tool_input.plan) { $summary = ([string]$call.tool_input.plan).Split([char]10)[0] }
if (-not [string]::IsNullOrWhiteSpace($summary)) { $body.summary = $summary.Trim() }
$payload = $body | ConvertTo-Json -Depth 30 -Compress
$payloadBytes = $utf8.GetBytes($payload)

$headers = @{ Authorization = ('Bearer ' + [string]$session.token) }
$url = ([string]$session.serverUrl).TrimEnd('/') + '/api/v1/relay/requests'
$response = Invoke-RestMethod -Method Post -Uri $url -Headers $headers -ContentType 'application/json; charset=utf-8' -Body $payloadBytes -TimeoutSec 1860
$decision = $response.hookSpecificOutput.decision
if ($null -eq $decision -or $decision -is [string]) { exit 1 }
if ($decision.behavior -ne 'allow' -and $decision.behavior -ne 'deny') { exit 1 }
$rendered = $response | ConvertTo-Json -Depth 30 -Compress
if ($rendered -match 'bypassPermissions') { exit 1 }
if ($toolName -eq 'AskUserQuestion' -or $toolName -eq 'ExitPlanMode') {
  if ($decision.behavior -eq 'allow' -and $null -eq $decision.updatedInput) { exit 1 }
}
$outBytes = $utf8.GetBytes($rendered + [char]10)
$stdout = [Console]::OpenStandardOutput()
$stdout.Write($outBytes, 0, $outBytes.Length)
$stdout.Flush()
exit 0
`;

function permissionRequestSettings(scriptPath) {
  const quoted = String(scriptPath).replace(/'/g, "''");
  return {
    matcher: "*",
    hooks: [
      {
        type: "command",
        command: `& '${quoted}'`,
        shell: "powershell",
        timeout: 1800,
        onFailure: "block",
      },
    ],
  };
}

function installPermissionRequestHook() {
  const home = process.env.USERPROFILE || os.homedir();
  const claudeDir = path.join(home, ".claude");
  const hookDir = path.join(claudeDir, "hooks");
  const hookPath = path.join(hookDir, "cmf-permission-request.ps1");
  fs.mkdirSync(hookDir, { recursive: true });
  const script = HOOK_SOURCE.replace(/^\uFEFF/, "").replace(/^\n/, "");
  fs.writeFileSync(hookPath, script.endsWith("\n") ? script : `${script}\n`, "utf8");

  const settingsPath = path.join(claudeDir, "settings.json");
  let settings = {};
  if (fs.existsSync(settingsPath)) {
    const text = fs.readFileSync(settingsPath, "utf8").replace(/^\uFEFF/, "");
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("Claude settings.json 不是对象，没有改写钩子");
    }
    settings = parsed;
  }
  if (!settings.hooks || typeof settings.hooks !== "object" || Array.isArray(settings.hooks)) settings.hooks = {};
  const entry = permissionRequestSettings(hookPath);
  const current = Array.isArray(settings.hooks.PermissionRequest) ? settings.hooks.PermissionRequest : [];
  const kept = current.filter((item) => {
    const hooks = item && Array.isArray(item.hooks) ? item.hooks : [];
    return !hooks.some((hook) => typeof hook?.command === "string" && hook.command.includes("cmf-permission-request.ps1"));
  });
  settings.hooks.PermissionRequest = [...kept, entry];
  fs.writeFileSync(settingsPath, `${JSON.stringify(settings, null, 2)}\n`, "utf8");
  return { hookPath, settingsPath };
}

module.exports = {
  HOOK_SOURCE,
  permissionRequestSettings,
  installPermissionRequestHook,
};
