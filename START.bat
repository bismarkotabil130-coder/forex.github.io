@echo off
echo.
echo ╔════════════════════════════════════════════════════╗
echo ║     🚀 FOREX DASHBOARD - QUICK START              ║
echo ╚════════════════════════════════════════════════════╝
echo.

:: Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js/npm not found!
    echo.
    echo Please install Node.js from: https://nodejs.org
    echo After installation, restart this script.
    pause
    exit /b 1
)

echo ✅ Node.js found: 
node --version

echo.
echo 📦 Installing dependencies...
echo.

call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Installation failed!
    pause
    exit /b 1
)

echo.
echo ╔════════════════════════════════════════════════════╗
echo ║     Dependencies installed successfully!           ║
echo ║     Starting Forex Dashboard Server...             ║
echo ╚════════════════════════════════════════════════════╝
echo.

timeout /t 2 /nobreak

npm start

pause
