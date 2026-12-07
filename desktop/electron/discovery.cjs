const { spawn } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const DISCOVERY_SCRIPT = String.raw`
$ErrorActionPreference = 'Stop'

$cmfNativeSource = @'
using System;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using System.Text;

public class CmfDiscoverNative {
  public const uint PROCESS_QUERY_INFORMATION = 0x0400;
  public const uint PROCESS_VM_READ = 0x0010;
  public const int ProcessBasicInformation = 0;

  [StructLayout(LayoutKind.Sequential)]
  public struct PROCESS_BASIC_INFORMATION {
    public IntPtr Reserved1;
    public IntPtr PebBaseAddress;
    public IntPtr Reserved2_0;
    public IntPtr Reserved2_1;
    public IntPtr UniqueProcessId;
    public IntPtr Reserved3;
  }

  public class CascadiaWindow {
    public long Hwnd;
    public int ProcessId;
    public string Title;
  }

  public delegate bool EnumWindowsProc(IntPtr hWnd, IntPtr lParam);

  [DllImport("kernel32.dll", SetLastError = true)]
  public static extern IntPtr OpenProcess(uint access, bool inherit, int processId);

  [DllImport("kernel32.dll", SetLastError = true)]
  public static extern bool CloseHandle(IntPtr handle);

  [DllImport("ntdll.dll")]
  public static extern int NtQueryInformationProcess(
    IntPtr processHandle,
    int processInformationClass,
    ref PROCESS_BASIC_INFORMATION processInformation,
    int processInformationLength,
    out int returnLength
  );

  [DllImport("kernel32.dll", SetLastError = true)]
  public static extern bool ReadProcessMemory(
    IntPtr processHandle,
    IntPtr baseAddress,
    byte[] buffer,
    int size,
    out IntPtr bytesRead
  );

  [DllImport("user32.dll")]
  public static extern bool EnumWindows(EnumWindowsProc lpEnumFunc, IntPtr lParam);

  [DllImport("user32.dll")]
  public static extern bool IsWindowVisible(IntPtr hWnd);

  [DllImport("user32.dll")]
  public static extern bool IsIconic(IntPtr hWnd);

  [DllImport("user32.dll", CharSet = CharSet.Unicode)]
  public static extern int GetClassName(IntPtr hWnd, StringBuilder lpClassName, int nMaxCount);

  [DllImport("user32.dll", CharSet = CharSet.Unicode)]
  public static extern int GetWindowText(IntPtr hWnd, StringBuilder lpString, int nMaxCount);

  [DllImport("user32.dll")]
  public static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint lpdwProcessId);

  public const uint GW_OWNER = 4;

  [DllImport("user32.dll")]
  public static extern IntPtr GetWindow(IntPtr hWnd, uint uCmd);

  public class PseudoConsoleOwner {
    public int ShellPid;
    public long OwnerHwnd;
  }

  public static string GetCwd(int processId) {
    if (processId <= 0 || IntPtr.Size != 8) return "";
    IntPtr handle = OpenProcess(PROCESS_QUERY_INFORMATION | PROCESS_VM_READ, false, processId);
    if (handle == IntPtr.Zero) return "";
    try {
      PROCESS_BASIC_INFORMATION pbi = new PROCESS_BASIC_INFORMATION();
      int returnLength;
      int status = NtQueryInformationProcess(
        handle,
        ProcessBasicInformation,
        ref pbi,
        Marshal.SizeOf(pbi),
        out returnLength
      );
      if (status != 0 || pbi.PebBaseAddress == IntPtr.Zero) return "";
      byte[] pointerBuffer = new byte[8];
      IntPtr bytesRead;
      IntPtr parametersAddress = new IntPtr(pbi.PebBaseAddress.ToInt64() + 0x20);
      if (!ReadProcessMemory(handle, parametersAddress, pointerBuffer, 8, out bytesRead)) return "";
      long processParameters = BitConverter.ToInt64(pointerBuffer, 0);
      if (processParameters == 0) return "";
      byte[] unicodeString = new byte[16];
      IntPtr directoryAddress = new IntPtr(processParameters + 0x38);
      if (!ReadProcessMemory(handle, directoryAddress, unicodeString, 16, out bytesRead)) return "";
      int length = BitConverter.ToUInt16(unicodeString, 0);
      long buffer = BitConverter.ToInt64(unicodeString, 8);
      if (length <= 0 || buffer == 0) return "";
      byte[] name = new byte[length];
      if (!ReadProcessMemory(handle, new IntPtr(buffer), name, length, out bytesRead)) return "";
      return Encoding.Unicode.GetString(name).TrimEnd('\0').Trim();
    } catch {
      return "";
    } finally {
      CloseHandle(handle);
    }
  }

  public static CascadiaWindow[] ListCascadiaWindows() {
    List<CascadiaWindow> list = new List<CascadiaWindow>();
    EnumWindows(delegate(IntPtr hWnd, IntPtr lParam) {
      // Minimized windows typically keep WS_VISIBLE; still keep IsIconic so a filter never drops them.
      if (!IsWindowVisible(hWnd) && !IsIconic(hWnd)) return true;
      StringBuilder className = new StringBuilder(256);
      if (GetClassName(hWnd, className, 256) <= 0) return true;
      if (!string.Equals(className.ToString(), "CASCADIA_HOSTING_WINDOW_CLASS", StringComparison.Ordinal)) return true;
      uint windowProcessId = 0;
      GetWindowThreadProcessId(hWnd, out windowProcessId);
      if (windowProcessId == 0 || windowProcessId > (uint)int.MaxValue) return true;
      StringBuilder title = new StringBuilder(1024);
      GetWindowText(hWnd, title, 1024);
      long hwndValue = hWnd.ToInt64();
      if (hwndValue <= 0) return true;
      CascadiaWindow window = new CascadiaWindow();
      window.Hwnd = hwndValue;
      window.ProcessId = (int)windowProcessId;
      window.Title = title.ToString().Trim();
      list.Add(window);
      return true;
    }, IntPtr.Zero);
    return list.ToArray();
  }

  public static PseudoConsoleOwner[] ListPseudoConsoleOwners() {
    List<PseudoConsoleOwner> list = new List<PseudoConsoleOwner>();
    EnumWindows(delegate(IntPtr hWnd, IntPtr lParam) {
      StringBuilder className = new StringBuilder(256);
      if (GetClassName(hWnd, className, 256) <= 0) return true;
      if (!string.Equals(className.ToString(), "PseudoConsoleWindow", StringComparison.Ordinal)) return true;
      uint shellPid = 0;
      GetWindowThreadProcessId(hWnd, out shellPid);
      if (shellPid == 0 || shellPid > (uint)int.MaxValue) return true;
      IntPtr owner = GetWindow(hWnd, GW_OWNER);
      if (owner == IntPtr.Zero) return true;
      StringBuilder ownerClass = new StringBuilder(256);
      if (GetClassName(owner, ownerClass, 256) <= 0) return true;
      if (!string.Equals(ownerClass.ToString(), "CASCADIA_HOSTING_WINDOW_CLASS", StringComparison.Ordinal)) return true;
      long ownerHwnd = owner.ToInt64();
      if (ownerHwnd <= 0) return true;
      PseudoConsoleOwner item = new PseudoConsoleOwner();
      item.ShellPid = (int)shellPid;
      item.OwnerHwnd = ownerHwnd;
      list.Add(item);
      return true;
    }, IntPtr.Zero);
    return list.ToArray();
  }
}
'@

Add-Type -TypeDefinition $cmfNativeSource -Language CSharp

function Test-ClaudeProcess([string]$name, [string]$command) {
  if ($name -match '^(?i)claude(\.exe)?$') { return $true }
  if (-not $command) { return $false }
  if ($command -match '(?i)claude-code') { return $true }
  if ($command -match '(?i)@anthropic-ai/claude-code') { return $true }
  if ($command -match '(?i)(^|\s)claude(\.exe)?(\s|$)') { return $true }
  return $false
}
function Get-ShellKind([string]$name) {
  if ($name -match '^(?i)(powershell|pwsh)(\.exe)?$') { return 'powershell' }
  if ($name -match '^(?i)cmd(\.exe)?$') { return 'cmd' }
  return $null
}
function Get-Title([int]$processId) {
  try {
    $proc = Get-Process -Id $processId -ErrorAction Stop
    $title = [string]$proc.MainWindowTitle
    if (-not [string]::IsNullOrWhiteSpace($title)) { return $title.Trim() }
  } catch {}
  return ''
}
function Get-ProcessCwd([int]$processId) {
  if ($processId -le 0) { return '' }
  try {
    $cwd = [CmfDiscoverNative]::GetCwd($processId)
    if ($null -eq $cwd) { return '' }
    return ([string]$cwd).Trim()
  } catch {
    return ''
  }
}
function Get-LeafPath([string]$cwd) {
  if ([string]::IsNullOrWhiteSpace($cwd)) { return '' }
  $trimmed = $cwd.Trim().TrimEnd('\', '/')
  if ([string]::IsNullOrWhiteSpace($trimmed)) { return '' }
  try {
    $leaf = [System.IO.Path]::GetFileName($trimmed)
    if ([string]::IsNullOrWhiteSpace($leaf)) { return '' }
    return $leaf
  } catch {
    return ''
  }
}
function Test-TitleHasLeafToken([string]$title, [string]$leaf) {
  if ([string]::IsNullOrWhiteSpace($title) -or [string]::IsNullOrWhiteSpace($leaf)) { return $false }
  $parts = [regex]::Split($title, '[\\/|:\-_\s]+') | Where-Object { -not [string]::IsNullOrWhiteSpace($_) }
  foreach ($part in $parts) {
    if ([string]::Equals($part, $leaf, [System.StringComparison]::OrdinalIgnoreCase)) { return $true }
  }
  return $false
}
function Get-TitleCwdScore([string]$title, [string]$cwd) {
  if ([string]::IsNullOrWhiteSpace($title) -or [string]::IsNullOrWhiteSpace($cwd)) { return 0 }
  $t = $title.Trim()
  $c = $cwd.Trim().TrimEnd('\', '/')
  $leaf = Get-LeafPath $c
  if ([string]::Equals($t, $c, [System.StringComparison]::OrdinalIgnoreCase)) { return 100 }
  if ($leaf -and [string]::Equals($t, $leaf, [System.StringComparison]::OrdinalIgnoreCase)) { return 90 }
  if ($c.IndexOf($t, [System.StringComparison]::OrdinalIgnoreCase) -ge 0) { return 70 }
  if ($leaf -and (Test-TitleHasLeafToken $t $leaf)) { return 50 }
  return 0
}
function Test-CmdExeWindowTitle([string]$title) {
  if ([string]::IsNullOrWhiteSpace($title)) { return $false }
  return [bool]($title -match '(?i)(?:^|[\\/])cmd\.exe\s*$')
}

$script:associationPins = @()
$pinsRaw = [Environment]::GetEnvironmentVariable('CMF_DISCOVERY_PINS')
if (-not [string]::IsNullOrWhiteSpace($pinsRaw)) {
  try {
    $parsedPins = $pinsRaw | ConvertFrom-Json
    if ($null -ne $parsedPins) { $script:associationPins = @($parsedPins) }
  } catch {
    $script:associationPins = @()
  }
}

$procs = @(Get-CimInstance Win32_Process | Select-Object ProcessId, ParentProcessId, Name, CommandLine, CreationDate)
$byId = @{}
foreach ($proc in $procs) { $byId[[int]$proc.ProcessId] = $proc }

$cascadiaWindows = New-Object System.Collections.Generic.List[object]
$liveHwnds = New-Object System.Collections.Generic.List[int64]
$windowsByProcess = @{}
$nativeWindows = [CmfDiscoverNative]::ListCascadiaWindows()
if ($nativeWindows) {
  foreach ($nativeWindow in $nativeWindows) {
    $hwndValue = [int64]$nativeWindow.Hwnd
    if ($hwndValue -le 0) { continue }
    $windowProcessId = [int]$nativeWindow.ProcessId
    $windowInfo = [ordered]@{
      hwnd = $hwndValue
      processId = $windowProcessId
      title = [string]$nativeWindow.Title
    }
    $cascadiaWindows.Add($windowInfo) | Out-Null
    $liveHwnds.Add($hwndValue) | Out-Null
    if (-not $windowsByProcess.ContainsKey($windowProcessId)) {
      $windowsByProcess[$windowProcessId] = New-Object System.Collections.Generic.List[object]
    }
    $windowsByProcess[$windowProcessId].Add($windowInfo) | Out-Null
  }
}

$tabs = New-Object System.Collections.Generic.List[object]
$seenShell = @{}
foreach ($proc in $procs) {
  $name = [string]$proc.Name
  $command = [string]$proc.CommandLine
  if (-not (Test-ClaudeProcess $name $command)) { continue }
  $cursor = $proc
  $shell = $null
  $shellKind = $null
  for ($hop = 0; $hop -lt 12; $hop++) {
    $parent = $byId[[int]$cursor.ParentProcessId]
    if (-not $parent) { break }
    $kind = Get-ShellKind ([string]$parent.Name)
    if ($kind) { $shell = $parent; $shellKind = $kind; break }
    $cursor = $parent
  }
  if (-not $shell) { continue }
  $shellPid = [int]$shell.ProcessId
  if ($seenShell.ContainsKey($shellPid)) { continue }
  $seenShell[$shellPid] = $true
  $hostKind = 'console'
  $hostPid = $shellPid
  $title = ''
  $walk = $shell
  for ($hop = 0; $hop -lt 12 -and $walk; $hop++) {
    $walkName = [string]$walk.Name
    if ($walkName -match '^(?i)WindowsTerminal(\.exe)?$') {
      $hostKind = 'windowsterminal'
      $hostPid = [int]$walk.ProcessId
    }
    $foundTitle = Get-Title ([int]$walk.ProcessId)
    if ($foundTitle) { $title = $foundTitle }
    $walk = $byId[[int]$walk.ParentProcessId]
  }
  $started = $null
  if ($shell.CreationDate) {
    $started = ([datetime]$shell.CreationDate).ToUniversalTime().ToString('o')
  }
  $hint = $command
  if ($hint.Length -gt 160) { $hint = $hint.Substring(0, 160) }
  $cwd = Get-ProcessCwd $shellPid
  if (-not $cwd) { $cwd = Get-ProcessCwd ([int]$proc.ProcessId) }
  $tabs.Add([ordered]@{
    shell = $shellKind
    pid = $shellPid
    startedAt = $started
    claudePid = [int]$proc.ProcessId
    commandHint = $hint
    title = $title
    hostKind = $hostKind
    hostPid = $hostPid
    cwd = $cwd
  }) | Out-Null
}

function Add-DiscoveredConsole($results, $shellList, $windowInfo) {
  $representative = $null
  $shellPids = New-Object System.Collections.Generic.List[int]
  foreach ($item in $shellList) {
    if ($null -eq $representative -or [int]$item.pid -lt [int]$representative.pid) {
      $representative = $item
    }
    $shellPids.Add([int]$item.pid)
  }
  if ($null -eq $representative) { return }
  $title = [string]$representative.title
  $hostHwnd = $null
  if ($null -ne $windowInfo) {
    if (-not [string]::IsNullOrWhiteSpace([string]$windowInfo.title)) {
      $title = [string]$windowInfo.title
    }
    if ($windowInfo.hwnd -and [int64]$windowInfo.hwnd -gt 0) {
      $hostHwnd = [int64]$windowInfo.hwnd
    }
  }
  $results.Add([ordered]@{
    shell = $representative.shell
    pid = [int]$representative.pid
    shellPids = $shellPids.ToArray()
    startedAt = $representative.startedAt
    claudePid = [int]$representative.claudePid
    commandHint = $representative.commandHint
    title = $title
    hostKind = $representative.hostKind
    hostPid = [int]$representative.hostPid
    hostHwnd = $hostHwnd
  }) | Out-Null
}

function Get-PseudoConsoleOwnerByPid {
  $map = @{}
  try {
    foreach ($item in [CmfDiscoverNative]::ListPseudoConsoleOwners()) {
      $shellPid = [int]$item.ShellPid
      $ownerHwnd = [int64]$item.OwnerHwnd
      if ($shellPid -gt 0 -and $ownerHwnd -gt 0) {
        $map[$shellPid] = $ownerHwnd
      }
    }
  } catch {}
  return $map
}

function Get-UnusedWindowIndexes($windowList, $windowUsed) {
  $indexes = New-Object System.Collections.Generic.List[int]
  for ($wi = 0; $wi -lt $windowList.Count; $wi++) {
    if ($windowUsed.ContainsKey($wi)) { continue }
    $indexes.Add($wi) | Out-Null
  }
  return $indexes
}

function Assign-WindowsTerminalConsoles($results, $shellList, $windowList) {
  $shellCount = $shellList.Count
  $windowCount = $windowList.Count
  if ($windowCount -eq 0) {
    Add-DiscoveredConsole $results $shellList $null
    return
  }
  if ($windowCount -eq 1) {
    Add-DiscoveredConsole $results $shellList $windowList[0]
    return
  }

  $shellUsed = @{}
  $windowUsed = @{}
  $assignedWindowByShell = @{}

  try {
  foreach ($pin in $script:associationPins) {
    $pinHwnd = 0
    $pinPid = 0
    $pinClaude = 0
    try { if ($pin.hwnd) { $pinHwnd = [int64]$pin.hwnd } } catch { $pinHwnd = 0 }
    try { if ($pin.pid) { $pinPid = [int]$pin.pid } } catch { $pinPid = 0 }
    try { if ($pin.claudePid) { $pinClaude = [int]$pin.claudePid } } catch { $pinClaude = 0 }
    if ($pinHwnd -le 0 -or ($pinPid -le 0 -and $pinClaude -le 0)) { continue }
    $wi = -1
    for ($i = 0; $i -lt $windowCount; $i++) {
      if ($windowUsed.ContainsKey($i)) { continue }
      if ([int64]$windowList[$i].hwnd -eq $pinHwnd) { $wi = $i; break }
    }
    if ($wi -lt 0) { continue }
    $si = -1
    for ($j = 0; $j -lt $shellCount; $j++) {
      if ($shellUsed.ContainsKey($j)) { continue }
      $shellItem = $shellList[$j]
      if ($pinPid -gt 0 -and [int]$shellItem.pid -eq $pinPid) { $si = $j; break }
      if ($pinClaude -gt 0 -and [int]$shellItem.claudePid -eq $pinClaude) { $si = $j; break }
    }
    if ($si -lt 0) { continue }
    $shellUsed[$si] = $true
    $windowUsed[$wi] = $true
    $assignedWindowByShell[$si] = $wi
  }
  } catch {}

  $progress = $true
  while ($progress) {
    $progress = $false
    $bestScore = 0
    $pairs = New-Object System.Collections.Generic.List[object]
    for ($si = 0; $si -lt $shellCount; $si++) {
      if ($shellUsed.ContainsKey($si)) { continue }
      for ($wi = 0; $wi -lt $windowCount; $wi++) {
        if ($windowUsed.ContainsKey($wi)) { continue }
        $score = Get-TitleCwdScore ([string]$windowList[$wi].title) ([string]$shellList[$si].cwd)
        if ($score -le 0) { continue }
        $pairs.Add([ordered]@{ si = $si; wi = $wi; score = $score }) | Out-Null
        if ($score -gt $bestScore) { $bestScore = $score }
      }
    }
    if ($bestScore -le 0 -or $pairs.Count -eq 0) { break }
    $shellHits = @{}
    $windowHits = @{}
    foreach ($pair in $pairs) {
      if ([int]$pair.score -ne $bestScore) { continue }
      $si = [int]$pair.si
      $wi = [int]$pair.wi
      if ($shellHits.ContainsKey($si)) { $shellHits[$si] = [int]$shellHits[$si] + 1 } else { $shellHits[$si] = 1 }
      if ($windowHits.ContainsKey($wi)) { $windowHits[$wi] = [int]$windowHits[$wi] + 1 } else { $windowHits[$wi] = 1 }
    }
    foreach ($pair in $pairs) {
      if ([int]$pair.score -ne $bestScore) { continue }
      $si = [int]$pair.si
      $wi = [int]$pair.wi
      if ([int]$shellHits[$si] -eq 1 -and [int]$windowHits[$wi] -eq 1) {
        $shellUsed[$si] = $true
        $windowUsed[$wi] = $true
        $assignedWindowByShell[$si] = $wi
        $progress = $true
      }
    }
    if (-not $progress) { break }
  }

  $pseudoOwners = Get-PseudoConsoleOwnerByPid
  for ($si = 0; $si -lt $shellCount; $si++) {
    if ($shellUsed.ContainsKey($si)) { continue }
    $shellPid = [int]$shellList[$si].pid
    if (-not $pseudoOwners.ContainsKey($shellPid)) { continue }
    $ownerHwnd = [int64]$pseudoOwners[$shellPid]
    $wi = -1
    for ($i = 0; $i -lt $windowCount; $i++) {
      if ([int64]$windowList[$i].hwnd -eq $ownerHwnd) { $wi = $i; break }
    }
    if ($wi -lt 0) { continue }
    $shellUsed[$si] = $true
    $windowUsed[$wi] = $true
    $assignedWindowByShell[$si] = $wi
  }

  function Get-PreferredLeftoverWindows() {
    $unused = Get-UnusedWindowIndexes $windowList $windowUsed
    $better = New-Object System.Collections.Generic.List[int]
    $cmdOnly = New-Object System.Collections.Generic.List[int]
    foreach ($wi in $unused) {
      if (Test-CmdExeWindowTitle ([string]$windowList[$wi].title)) {
        $cmdOnly.Add($wi) | Out-Null
      } else {
        $better.Add($wi) | Out-Null
      }
    }
    if ($better.Count -gt 0) { return $better }
    return $cmdOnly
  }

  $unusedShells = New-Object System.Collections.Generic.List[int]
  for ($si = 0; $si -lt $shellCount; $si++) {
    if (-not $shellUsed.ContainsKey($si)) { $unusedShells.Add($si) | Out-Null }
  }
  $preferredWindows = @(Get-PreferredLeftoverWindows)
  if ($unusedShells.Count -eq 1 -and $preferredWindows.Count -eq 1) {
    $si = [int]$unusedShells[0]
    $wi = [int]$preferredWindows[0]
    $shellUsed[$si] = $true
    $windowUsed[$wi] = $true
    $assignedWindowByShell[$si] = $wi
    $unusedShells = New-Object System.Collections.Generic.List[int]
  }

  $shellsByWindow = @{}
  $unassignedShells = New-Object System.Collections.Generic.List[object]
  for ($si = 0; $si -lt $shellCount; $si++) {
    if ($assignedWindowByShell.ContainsKey($si)) {
      $wi = [int]$assignedWindowByShell[$si]
      if (-not $shellsByWindow.ContainsKey($wi)) {
        $shellsByWindow[$wi] = New-Object System.Collections.Generic.List[object]
      }
      $shellsByWindow[$wi].Add($shellList[$si]) | Out-Null
    } else {
      $unassignedShells.Add($shellList[$si]) | Out-Null
    }
  }

  $windowKeys = New-Object System.Collections.Generic.List[int]
  foreach ($key in $shellsByWindow.Keys) { $windowKeys.Add([int]$key) }
  foreach ($wi in $windowKeys) {
    Add-DiscoveredConsole $results $shellsByWindow[$wi] $windowList[$wi]
  }

  if ($unassignedShells.Count -eq 0) { return }

  # Do not guess remaining shell-to-window pairs by list order; a wrong HWND
  # corrupts the association row. Leave unmatched shells without a window.
  foreach ($shell in $unassignedShells) {
    $one = New-Object System.Collections.Generic.List[object]
    $one.Add($shell) | Out-Null
    Add-DiscoveredConsole $results $one $null
  }
}

$results = New-Object System.Collections.Generic.List[object]
$grouped = @{}
foreach ($tab in $tabs) {
  $key = ([string]$tab.hostKind) + ':' + ([string]$tab.hostPid)
  if (-not $grouped.ContainsKey($key)) { $grouped[$key] = New-Object System.Collections.Generic.List[object] }
  $grouped[$key].Add($tab) | Out-Null
}
$groupKeys = New-Object System.Collections.Generic.List[string]
foreach ($dictKey in $grouped.Keys) { $groupKeys.Add([string]$dictKey) }
foreach ($key in $groupKeys) {
  $list = $grouped[$key]
  $representative = $list[0]
  $hostKind = [string]$representative.hostKind
  $hostPid = [int]$representative.hostPid
  if ($hostKind -eq 'windowsterminal') {
    $processWindows = New-Object System.Collections.Generic.List[object]
    if ($windowsByProcess.ContainsKey($hostPid)) {
      foreach ($windowInfo in $windowsByProcess[$hostPid]) { $processWindows.Add($windowInfo) | Out-Null }
    }
    Assign-WindowsTerminalConsoles $results $list $processWindows
  } else {
    Add-DiscoveredConsole $results $list $null
  }
}

$livePids = @($procs | ForEach-Object { [int]$_.ProcessId })
if ($results.Count -eq 0) {
  $consoleJson = '[]'
} else {
  $consoleJson = $results | ConvertTo-Json -Depth 6 -Compress
  if ($results.Count -eq 1) { $consoleJson = '[' + $consoleJson + ']' }
}
if ($livePids.Count -eq 1) { $liveJson = '[' + ($livePids | ConvertTo-Json -Compress) + ']' }
elseif ($livePids.Count -eq 0) { $liveJson = '[]' }
else { $liveJson = $livePids | ConvertTo-Json -Compress }
if ($liveHwnds.Count -eq 0) { $liveHwndJson = '[]' }
elseif ($liveHwnds.Count -eq 1) { $liveHwndJson = '[' + ($liveHwnds[0].ToString()) + ']' }
else { $liveHwndJson = ($liveHwnds.ToArray() | ConvertTo-Json -Compress) }
$json = '{"consoles":' + $consoleJson + ',"livePids":' + $liveJson + ',"liveHwnds":' + $liveHwndJson + '}'
$utf8 = New-Object System.Text.UTF8Encoding $false
$bytes = $utf8.GetBytes($json)
$stdout = [Console]::OpenStandardOutput()
$stdout.Write($bytes, 0, $bytes.Length)
$stdout.Flush()
exit 0
`;

function asArray(value) {
  if (Array.isArray(value)) return value;
  if (value === undefined || value === null) return [];
  return [value];
}

function toPositiveInt(value) {
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
  }
  return Number.isInteger(value) && value > 0 ? value : null;
}

function normalizeDiscovery(parsed) {
  const consoles = asArray(Array.isArray(parsed) ? parsed : parsed?.consoles)
    .filter((row) => row && (row.shell === "powershell" || row.shell === "cmd") && Number.isInteger(row.pid))
    .map((row) => {
      const shellPids = asArray(row.shellPids).filter((pid) => Number.isInteger(pid));
      return {
        shell: row.shell,
        pid: row.pid,
        startedAt: row.startedAt ?? null,
        claudePid: Number.isInteger(row.claudePid) ? row.claudePid : null,
        commandHint: row.commandHint ?? null,
        title: row.title ?? null,
        hostKind: row.hostKind === "windowsterminal" ? "windowsterminal" : "console",
        hostPid: Number.isInteger(row.hostPid) ? row.hostPid : row.pid,
        hostHwnd: toPositiveInt(row.hostHwnd),
        shellPids: shellPids.length > 0 ? shellPids : [row.pid],
      };
    });
  const livePids = asArray(parsed?.livePids).filter((pid) => Number.isInteger(pid));
  const liveHwnds = asArray(parsed?.liveHwnds).map(toPositiveInt).filter((hwnd) => hwnd != null);
  return { consoles, livePids, liveHwnds };
}

function toDiscoveryPins(value) {
  return (Array.isArray(value) ? value : [])
    .map((row) => ({
      hwnd: toPositiveInt(row && (row.hwnd ?? row.hostHwnd)),
      pid: toPositiveInt(row && row.pid),
      claudePid: toPositiveInt(row && row.claudePid),
    }))
    .filter((row) => row.hwnd != null && (row.pid != null || row.claudePid != null));
}

function removeDiscoveryTemp(dir) {
  try {
    fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  } catch {
    // Windows can still hold the temp script briefly after powershell exits; leftover dir is harmless.
  }
}

function discoverConsoles(pins) {
  if (process.platform !== "win32") {
    return Promise.reject(new Error("只能在 Windows 上发现 PowerShell 或 cmd 里的会话"));
  }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "cmf-discover-"));
  const file = path.join(dir, "discover.ps1");
  const script = DISCOVERY_SCRIPT.replace(/^\n/, "");
  fs.writeFileSync(file, script.endsWith("\n") ? script : `${script}\n`, "utf8");
  const env = { ...process.env };
  const pinList = toDiscoveryPins(pins);
  if (pinList.length > 0) env.CMF_DISCOVERY_PINS = JSON.stringify(pinList);
  return new Promise((resolve, reject) => {
    let settled = false;
    const finish = (settle) => {
      if (settled) return;
      settled = true;
      removeDiscoveryTemp(dir);
      settle();
    };
    const child = spawn(
      "powershell.exe",
      ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-File", file],
      { windowsHide: true, env },
    );
    let stdout = Buffer.alloc(0);
    let stderr = "";
    child.stdout.on("data", (chunk) => {
      stdout = Buffer.concat([stdout, chunk]);
    });
    child.stderr.on("data", (chunk) => {
      stderr += chunk.toString("utf8");
    });
    child.on("error", () => finish(() => reject(new Error("没有找到 powershell.exe，无法读取进程表"))));
    child.on("close", (code) => {
      finish(() => {
        if (code !== 0) {
          reject(new Error(stderr.trim() || "读取进程表失败"));
          return;
        }
        try {
          resolve(normalizeDiscovery(JSON.parse(stdout.toString("utf8") || "{}")));
        } catch {
          reject(new Error("进程表结果无法解析"));
        }
      });
    });
  });
}


function runPowershellScript(script, parseFailedMessage) {
  if (process.platform !== "win32") {
    return Promise.reject(new Error("只能在 Windows 上查询窗口"));
  }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "cmf-discover-"));
  const file = path.join(dir, "discover.ps1");
  const body = String(script).replace(/^\n/, "");
  fs.writeFileSync(file, body.endsWith("\n") ? body : `${body}\n`, "utf8");
  return new Promise((resolve, reject) => {
    let settled = false;
    const finish = (settle) => {
      if (settled) return;
      settled = true;
      removeDiscoveryTemp(dir);
      settle();
    };
    const child = spawn(
      "powershell.exe",
      ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-File", file],
      { windowsHide: true },
    );
    let stdout = Buffer.alloc(0);
    let stderr = "";
    child.stdout.on("data", (chunk) => {
      stdout = Buffer.concat([stdout, chunk]);
    });
    child.stderr.on("data", (chunk) => {
      stderr += chunk.toString("utf8");
    });
    child.on("error", () => finish(() => reject(new Error("没有找到 powershell.exe，无法读取进程表"))));
    child.on("close", (code) => {
      finish(() => {
        if (code !== 0) {
          reject(new Error(stderr.trim() || "读取进程表失败"));
          return;
        }
        try {
          resolve(JSON.parse(stdout.toString("utf8") || "{}"));
        } catch {
          reject(new Error(parseFailedMessage || "进程表结果无法解析"));
        }
      });
    });
  });
}

const LIVE_WINDOWS_SCRIPT = String.raw`
$ErrorActionPreference = 'Stop'

$cmfNativeSource = @'
using System;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using System.Text;

public class CmfLiveWindowsNative {
  public class CascadiaWindow {
    public long Hwnd;
    public int ProcessId;
    public string Title;
  }

  public delegate bool EnumWindowsProc(IntPtr hWnd, IntPtr lParam);

  [DllImport("user32.dll")]
  public static extern bool EnumWindows(EnumWindowsProc lpEnumFunc, IntPtr lParam);

  [DllImport("user32.dll")]
  public static extern bool IsWindowVisible(IntPtr hWnd);

  [DllImport("user32.dll")]
  public static extern bool IsIconic(IntPtr hWnd);

  [DllImport("user32.dll", CharSet = CharSet.Unicode)]
  public static extern int GetClassName(IntPtr hWnd, StringBuilder lpClassName, int nMaxCount);

  [DllImport("user32.dll")]
  public static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint lpdwProcessId);

  public static CascadiaWindow[] ListCascadiaWindows() {
    List<CascadiaWindow> list = new List<CascadiaWindow>();
    EnumWindows(delegate(IntPtr hWnd, IntPtr lParam) {
      // Minimized windows typically keep WS_VISIBLE; still keep IsIconic so a filter never drops them.
      if (!IsWindowVisible(hWnd) && !IsIconic(hWnd)) return true;
      StringBuilder className = new StringBuilder(256);
      if (GetClassName(hWnd, className, 256) <= 0) return true;
      if (!string.Equals(className.ToString(), "CASCADIA_HOSTING_WINDOW_CLASS", StringComparison.Ordinal)) return true;
      uint windowProcessId = 0;
      GetWindowThreadProcessId(hWnd, out windowProcessId);
      if (windowProcessId == 0 || windowProcessId > (uint)int.MaxValue) return true;
      long hwndValue = hWnd.ToInt64();
      if (hwndValue <= 0) return true;
      CascadiaWindow window = new CascadiaWindow();
      window.Hwnd = hwndValue;
      window.ProcessId = (int)windowProcessId;
      window.Title = "";
      list.Add(window);
      return true;
    }, IntPtr.Zero);
    return list.ToArray();
  }
}
'@

$dll = Join-Path $env:TEMP 'cmf-live-windows-v2.dll'
$loaded = $false
if (Test-Path -LiteralPath $dll) {
  try {
    Add-Type -Path $dll
    $loaded = $true
  } catch {
    $loaded = $false
  }
}
if (-not $loaded) {
  try {
    Add-Type -TypeDefinition $cmfNativeSource -Language CSharp -OutputAssembly $dll
    Add-Type -Path $dll
    $loaded = $true
  } catch {
    Add-Type -TypeDefinition $cmfNativeSource -Language CSharp
  }
}

$liveHwnds = New-Object System.Collections.Generic.List[int64]
$nativeWindows = [CmfLiveWindowsNative]::ListCascadiaWindows()
if ($nativeWindows) {
  foreach ($nativeWindow in $nativeWindows) {
    $hwndValue = [int64]$nativeWindow.Hwnd
    if ($hwndValue -le 0) { continue }
    $liveHwnds.Add($hwndValue) | Out-Null
  }
}

$livePids = @()
try {
  $livePids = @(Get-Process | ForEach-Object { [int]$_.Id })
} catch {
  $livePids = @()
}

if ($liveHwnds.Count -eq 0) { $liveHwndJson = '[]' }
elseif ($liveHwnds.Count -eq 1) { $liveHwndJson = '[' + ($liveHwnds[0].ToString()) + ']' }
else { $liveHwndJson = ($liveHwnds.ToArray() | ConvertTo-Json -Compress) }
if ($livePids.Count -eq 0) { $liveJson = '[]' }
elseif ($livePids.Count -eq 1) { $liveJson = '[' + ($livePids[0].ToString()) + ']' }
else { $liveJson = ($livePids | ConvertTo-Json -Compress) }
$json = '{"livePids":' + $liveJson + ',"liveHwnds":' + $liveHwndJson + '}'
$utf8 = New-Object System.Text.UTF8Encoding $false
$bytes = $utf8.GetBytes($json)
$stdout = [Console]::OpenStandardOutput()
$stdout.Write($bytes, 0, $bytes.Length)
$stdout.Flush()
exit 0
`

function listLiveWindows() {
  if (process.platform !== "win32") {
    return Promise.resolve({ liveHwnds: [], livePids: [] });
  }
  return runPowershellScript(LIVE_WINDOWS_SCRIPT, "窗口状态结果无法解析").then((parsed) => {
    const livePids = asArray(parsed?.livePids)
      .map((pid) => toPositiveInt(pid))
      .filter((pid) => pid != null);
    const liveHwnds = asArray(parsed?.liveHwnds)
      .map((hwnd) => toPositiveInt(hwnd))
      .filter((hwnd) => hwnd != null);
    return { liveHwnds, livePids };
  });
}

module.exports = { DISCOVERY_SCRIPT, LIVE_WINDOWS_SCRIPT, discoverConsoles, normalizeDiscovery, listLiveWindows, runPowershellScript };
