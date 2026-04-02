@echo off
REM 🚀 Forex ProTips - One-Click GitHub Pages Deployment
REM This script pushes your frontend to GitHub Pages

echo.
echo ╔════════════════════════════════════════════════════╗
echo ║  🚀 FOREX PROTIPS - GITHUB PAGES DEPLOYMENT        ║
echo ║     https://github.com/bismarkotabil130-coder    ║
echo ║     Repository: forex.github.io                   ║
echo ╚════════════════════════════════════════════════════╝
echo.

REM Check if git is installed
where git >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Git is not installed
    echo    Download: https://git-scm.com/download/win
    pause
    exit /b 1
)

echo ✓ Git found
echo.

cd /d "%~dp0"

REM Check if .git exists
if not exist ".git" (
    echo ❌ Git repository not found
    echo    Run from the project root directory
    pause
    exit /b 1
)

echo 📋 Preparing deployment...
echo.

REM Option 1: Check if GitHub CLI is available
where gh >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo ✓ GitHub CLI detected
    echo   Pushing with GitHub CLI...
    echo.
    git push -u origin main
    if %ERRORLEVEL% EQU 0 (
        goto success
    ) else (
        goto error
    )
)

REM Option 2: Prompt for token
echo ⚠️  GitHub CLI not found
echo    Using token-based authentication
echo.
echo 📋 Steps:
echo    1. Go to: https://github.com/settings/tokens
echo    2. Click: Generate new token (classic)
echo    3. Scopes: repo, public_repo
echo    4. Copy the token (save it!)
echo.
set /p token="Paste your GitHub token: "

if "%token%"=="" (
    echo ❌ No token provided
    pause
    exit /b 1
)

echo.
echo 📤 Pushing to GitHub...
git remote remove origin >nul 2>&1
git remote add origin https://%token%@github.com/bismarkotabil130-coder/forex.github.io.git
git push -u origin main

if %ERRORLEVEL% EQU 0 (
    goto success
) else (
    goto error
)

:success
echo.
echo ╔════════════════════════════════════════════════════╗
echo ║  ✅ DEPLOYMENT SUCCESSFUL!                         ║
echo ╚════════════════════════════════════════════════════╝
echo.
echo 🌐 Your site will be live at:
echo    https://bismarkotabil130-coder.github.io/forex.github.io/
echo.
echo ⏱️  Wait 2-3 minutes for GitHub Pages to build
echo    Then refresh the above URL
echo.
echo 📊 Monitor deployment:
echo    https://github.com/bismarkotabil130-coder/forex.github.io/actions
echo.
pause
exit /b 0

:error
echo.
echo ❌ DEPLOYMENT FAILED
echo.
echo 💡 Troubleshooting:
echo    1. Check token is correct
echo    2. Verify internet connection
echo    3. Check GitHub repo permissions
echo    4. Try: git status
echo.
pause
exit /b 1
