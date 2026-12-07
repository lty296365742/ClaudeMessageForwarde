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
  echo This API needs Node.js 22.
  echo Place portable Node next to this file as node-v22.23.5-win-x64\node.exe
  echo or node-v22-win-x64\node.exe.
  echo A system Node that is not version 22, including Node 24, is not used.
  echo.
  pause
  exit /b 1
)
echo Using Node: %NODE_EXE%
"%NODE_EXE%" -e "const net=require('net');const s=net.createServer();s.once('error',e=>{if(e.code==='EADDRINUSE'){console.error('Port 8787 is already in use. This window will not start a second API.');console.error('Leave the existing program running, or stop it, then run start-api.bat again.');process.exit(1)} console.error('Could not listen on port 8787.');console.error(e.message);process.exit(1)});s.listen(8787,'0.0.0.0',()=>s.close(()=>process.exit(0)))"
if errorlevel 1 (
  echo.
  pause
  exit /b 1
)
if not exist "%~dp0data" mkdir "%~dp0data"
if not exist "%~dp0data\cmf.env" (
  "%NODE_EXE%" -e "const fs=require('fs');const c=require('crypto');const s=c.randomBytes(32).toString('hex');fs.writeFileSync('data/cmf.env','JWT_SECRET='+s+'\n');"
  if errorlevel 1 (
    echo Could not create data\cmf.env.
    echo.
    pause
    exit /b 1
  )
  echo Created data\cmf.env with a random secret for this PC only.
)
set "JWT_SECRET="
for /f "usebackq tokens=1,* delims==" %%A in ("%~dp0data\cmf.env") do (
  if /I "%%A"=="JWT_SECRET" set "JWT_SECRET=%%B"
)
if not defined JWT_SECRET (
  echo data\cmf.env has no JWT_SECRET.
  echo Delete data\cmf.env and run start-api.bat again to create a new local secret.
  echo.
  pause
  exit /b 1
)
set NODE_ENV=production
set HOST=0.0.0.0
set PORT=8787
set DATA_DIR=%~dp0data
echo API on this PC: http://127.0.0.1:8787
echo From a phone on the same LAN, use http://<PC-LAN-IPv4>:8787
echo Do not use 127.0.0.1 on the phone. Leave this window open.
echo Relay timeout default is 1800 seconds.
"%NODE_EXE%" server.cjs
if errorlevel 1 (
  echo The API stopped.
  echo.
  pause
  exit /b 1
)
