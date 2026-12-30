@echo off
chcp 65001 >nul
cd /d "%~dp0"
title SOUL ARENA

where python >nul 2>nul
if errorlevel 1 (
  echo Python was not found. Opening index.html directly...
  echo Install Python and run this file again for the full local server features.
  start "" "index.html"
  exit /b
)

python "%~dp0server.py" --port 8765 --bind 127.0.0.1 --open
if errorlevel 1 (
  echo.
  echo Failed to start the local game server. Please read the message above.
  echo If the port is in use, close the other server first and try again.
)
pause
