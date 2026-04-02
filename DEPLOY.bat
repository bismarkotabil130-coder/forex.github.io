@echo off
REM Quick Deployment to GitHub Pages
REM Prerequisites: Git installed, GitHub account setup

echo.
echo ╔════════════════════════════════════════════════════╗
echo ║  🚀 DEPLOY TO GITHUB PAGES                         ║
echo ║  GitHub: github.com/bismarkotabil130               ║
echo ╚════════════════════════════════════════════════════╝
echo.

REM Check if git is installed
where git >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Git is not installed. Please install Git first.
    echo    Download: https://git-scm.com/download/win
    pause
    exit /b 1
)

echo ✓ Git found
echo.

REM Navigate to project root
cd /d "%~dp0"

REM Check if .git exists
if not exist ".git" (
    echo 🔄 Initializing Git repository...
    git init
    git add .
    git commit -m "Forex ProTips Frontend - Initial commit"
    git branch -M main
    
    echo.
    echo ❗ Important: Add your GitHub remote
    echo    Run: git remote add origin https://github.com/bismarkotabil130/forex.git
    echo.
    pause
    exit /b 0
)

REM Build frontend
echo 📦 Building production bundle...
cd frontend
call npm run build
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Build failed
    pause
    exit /b 1
)
cd ..

echo ✅ Build successful!
echo.

REM Prepare for push
echo 🔄 Preparing for deployment...
git add .
git commit -m "Deploy: Production build - %date% %time%"

REM Push to GitHub
echo.
echo 📤 Pushing to GitHub...
echo    This will upload your code to GitHub Pages
echo.
echo    Repository: https://github.com/bismarkotabil130/forex
echo    Live URL: https://bismarkotabil130.github.io/forex/
echo.
pause

git push -u origin main

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ✅ Deployment successful!
    echo.
    echo 🌐 Your site will be live at:
    echo    https://bismarkotabil130.github.io/forex/
    echo.
    echo ⏱️  Wait 2-3 minutes for GitHub Pages to build
    echo    Then refresh the link above
    echo.
) else (
    echo.
    echo ❌ Push failed. Check your GitHub credentials:
    echo    https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens
    echo.
)

pause
