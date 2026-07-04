@echo off
cd /d "%~dp0"
start "" http://localhost:8080/yn-cars.html
node server.js
pause
