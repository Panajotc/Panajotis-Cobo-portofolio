@echo off
cd /d "%~dp0"
"C:\Program Files\nodejs\npm.cmd" run preview -- --port 4173 --host 127.0.0.1
