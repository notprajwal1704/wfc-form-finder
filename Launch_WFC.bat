@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Install Node.js 20 or later, then run this launcher again.
  pause
  exit /b 1
)
echo Open http://127.0.0.1:5173/ in your browser.
echo Keep this window open while using the app. Press Ctrl+C to stop.
node app\curve-studio\serve.mjs
pause
