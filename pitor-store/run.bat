@echo off
echo Installing packages (first time only, please wait)...
call npm run setup
echo Starting backend and frontend...
start "" http://localhost:5173
call npm run dev:all
pause
