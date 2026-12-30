@echo off
setlocal
cd /d "%~dp0"
chcp 65001 >nul
title TOKEN RIDGE - Test
set "NODE=node.exe"
if exist "%ProgramFiles%\nodejs\node.exe" set "NODE=%ProgramFiles%\nodejs\node.exe"
"%NODE%" --no-warnings "work\launch.cjs" %1
if errorlevel 1 (
 echo Startup failed. Check Node.js 24 and the error above.
 pause
 exit /b 1
)
