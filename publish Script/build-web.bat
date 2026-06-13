@echo off
cd /d "%~dp0.."
node "%~dp0build-web.mjs" %*
if errorlevel 1 exit /b 1
pause
