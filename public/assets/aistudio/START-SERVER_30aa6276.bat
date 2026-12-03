@echo off
title Pushpa Hand Tools - Local Showcase Server
echo Starting Pushpa Hand Tools 3D Showcase on http://localhost:8080 ...
start "" "http://localhost:8080"
python -m http.server 8080
pause
