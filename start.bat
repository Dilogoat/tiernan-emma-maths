@echo off
title Tiernan ^& Emma Maths Adventure
cd /d "%~dp0"

echo.
echo  ========================================
echo   Tiernan ^& Emma Maths Adventure
echo  ========================================
echo.
echo  Starting server on http://localhost:3000
echo  LAN access: http://YOUR-PC-IP:3000  (find IP: ipconfig)
echo  Keep this window open while playing!
echo.
echo  If phones/tablets cannot connect, allow Python through
echo  Windows Firewall for port 3000, e.g.:
echo    netsh advfirewall firewall add rule name="Tiernan Emma Maths" dir=in action=allow protocol=TCP localport=3000
echo.

start "" "http://localhost:3000"
python server\server.py

if errorlevel 1 (
  echo.
  echo  ERROR: Could not start server. Is Python installed?
  echo  Try: python --version
  pause
)
