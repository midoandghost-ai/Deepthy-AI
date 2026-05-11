@echo off
title Deepthy AI
echo Starting Deepthy AI...
cd /d "%~dp0backend"
call npm install
call npm start