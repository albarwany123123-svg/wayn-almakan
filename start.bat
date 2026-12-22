@echo off
chcp 65001 >nul
title Wayn Al Makan v1.3
cd /d "%~dp0"

echo ==========================================
echo   Wayn Al Makan v1.3 - Server Launcher
echo ==========================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [!] Node.js is not installed on this PC.
  echo [!] Opening local offline mode (public\index.html)...
  echo     Install Node.js 18+ from https://nodejs.org for online multiplayer.
  start "" "public\index.html"
  pause
  exit /b 0
)

if not exist "node_modules" (
  echo [+] Installing dependencies (npm install)...
  call npm install
  if errorlevel 1 (
    echo [!] npm install failed. Opening local mode instead...
    start "" "public\index.html"
    pause
    exit /b 1
  )
)

echo [+] Starting server at http://localhost:3000 ...
echo [i] Keep this window open while playing online.
start "" cmd /c "timeout /t 2 /nobreak >nul & start http://localhost:3000"
node server.js
pause
