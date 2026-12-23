@echo off
title Small Lunch, church mode
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Phones need a free program called Node.js, from https://nodejs.org
  echo Without it you can still double-click church.html and have people call out answers.
  pause
  exit /b
)
rem Opens the page as soon as the game answers, and gives up quietly after half a minute.
start "" /b node -e "const until=Date.now()+30000,look=()=>fetch('http://localhost:5195/api/rooms').then(()=>require('child_process').exec('start http://localhost:5195/church'),()=>Date.now()<until&&setTimeout(look,250));look()"
node tools\serve.mjs --church
pause
