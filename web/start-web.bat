@echo off
setlocal EnableDelayedExpansion
cd /d "%~dp0"
set "NODE_EXE="
if exist "%~dp0node-v22.23.5-win-x64\node.exe" set "NODE_EXE=%~dp0node-v22.23.5-win-x64\node.exe"
if not defined NODE_EXE if exist "%~dp0node-v22-win-x64\node.exe" set "NODE_EXE=%~dp0node-v22-win-x64\node.exe"
if not defined NODE_EXE (
  where node >nul 2>&1
  if not errorlevel 1 (
    for /f "delims=." %%v in ('node -p "process.versions.node"') do set "NODE_MAJOR=%%v"
    if "!NODE_MAJOR!"=="22" set "NODE_EXE=node"
  )
)
if not defined NODE_EXE (
  echo This page needs Node.js 22.
  echo Place portable Node next to this file as node-v22.23.5-win-x64\node.exe
  echo or node-v22-win-x64\node.exe.
  echo A system Node that is not version 22, including Node 24, is not used.
  echo.
  pause
  exit /b 1
)
echo Using Node: %NODE_EXE%
set HOST=0.0.0.0
set PORT=43123
echo On this PC, open http://127.0.0.1:43123
echo On a phone on the same LAN, open http://<PC-LAN-IPv4>:43123
echo Do not open 127.0.0.1 on the phone.
echo Packaged API in web\cmf-config.json is http://116.62.231.3:8787
echo For a local API, set apiBase to http://127.0.0.1:8787
echo For the phone, set apiBase to http://<PC-LAN-IPv4>:8787
echo Or open http://<PC-LAN-IPv4>:43123/?api=http://<PC-LAN-IPv4>:8787
"%NODE_EXE%" web-server.cjs
if errorlevel 1 (
  echo The page server stopped.
  pause
  exit /b 1
)
