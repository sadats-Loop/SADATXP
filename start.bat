@echo off
setlocal EnableExtensions
cd /d "%~dp0"

 echo.
 echo  ==============================================
 echo        SADAT XP - DEVELOPER PORTFOLIO v1.2.3
 echo  ==============================================
 echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js is not installed.
  echo Install Node.js 20.9 or newer from https://nodejs.org/
  pause
  exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
  echo [ERROR] npm was not found. Reinstall Node.js with npm included.
  pause
  exit /b 1
)

if not exist node_modules (
  echo [1/3] Installing project dependencies. This happens only on first run...
  call npm install
  if errorlevel 1 (
    echo.
    echo [ERROR] Dependency installation failed. Check your internet connection.
    pause
    exit /b 1
  )
) else (
  echo [1/3] Dependencies are already installed.
)

set "PORT_PID="
for /f "tokens=5" %%P in ('netstat -ano 2^>nul ^| findstr /R /C:":3000 .*LISTENING"') do set "PORT_PID=%%P"
if defined PORT_PID (
  echo.
  echo [ERROR] Port 3000 is already being used by process ID %PORT_PID%.
  echo An older Sadat XP server or another application may still be running.
  echo Stop that server with Ctrl+C in its terminal, then run start.bat again.
  echo This script will not silently switch to port 3001 because that can make
  echo the browser display the old site while the new site runs elsewhere.
  pause
  exit /b 1
)

if exist .next (
  echo [2/3] Removing the previous Next.js cache to prevent stale assets...
  rmdir /s /q .next
  if exist .next (
    echo [ERROR] Could not clear .next. Close any running Next.js process and retry.
    pause
    exit /b 1
  )
) else (
  echo [2/3] No previous Next.js cache found.
)

echo.
echo [3/3] Starting Sadat XP v1.2.3...
echo Open http://localhost:3000
 echo To test on another device on the same Wi-Fi, use this PC's local IP address.
 echo Press Ctrl+C to stop the server.
 echo.
call npm run dev -- --hostname 0.0.0.0
pause
