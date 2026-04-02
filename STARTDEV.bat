@echo off
REM Forex ProTips - Complete Startup Script for Windows
REM Starts both Backend (port 3000) and Frontend (port 5173)

setlocal enabledelayedexpansion

echo.
echo ╔════════════════════════════════════════════════════╗
echo ║  🚀 FOREX PROTIPS - STARTING APPLICATION           ║
echo ║  Frontend: http://localhost:5173                   ║
echo ║  Backend:  http://localhost:3000                   ║
echo ╚════════════════════════════════════════════════════╝
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Error: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo ✓ Node.js found: 
node --version

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Error: npm is not installed
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo ✓ npm found: 
npm --version
echo.

REM Navigate to project root
cd /d "%~dp0"

REM Check if node_modules exists, if not install dependencies
if not exist "node_modules" (
    echo 📦 Installing backend dependencies...
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo ❌ Failed to install backend dependencies
        pause
        exit /b 1
    )
)

REM Check if frontend/node_modules exists, if not install dependencies
if not exist "frontend\node_modules" (
    echo 📦 Installing frontend dependencies...
    cd frontend
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo ❌ Failed to install frontend dependencies
        pause
        exit /b 1
    )
    cd ..
)

REM Start the backend in a new window
echo.
echo 🔄 Starting Backend Server (port 3000)...
start "Forex ProTips Backend" cmd /k npm run start

REM Give backend time to start
timeout /t 2 /nobreak

REM Start the frontend in a new window
echo 🔄 Starting Frontend Server (port 5173)...
cd frontend
start "Forex ProTips Frontend" cmd /k npm run dev

echo.
echo ✅ Both servers started successfully!
echo.
echo 📍 Access the application:
echo    Frontend: http://localhost:5173
echo    Backend:  http://localhost:3000/api/health
echo.
echo 📝 Background Servers:
echo    - Backend: Close "Forex ProTips Backend" window to stop
echo    - Frontend: Close "Forex ProTips Frontend" window to stop
echo.
echo 💡 Tip: Open both windows to see logs
echo.
pause

endlocal
