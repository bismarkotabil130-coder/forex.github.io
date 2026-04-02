#!/bin/bash

# Quick Deployment to GitHub Pages
# Prerequisites: Git installed, GitHub account setup

echo ""
echo "╔════════════════════════════════════════════════════╗"
echo "║  🚀 DEPLOY TO GITHUB PAGES                         ║"
echo "║  GitHub: github.com/bismarkotabil130               ║"
echo "╚════════════════════════════════════════════════════╝"
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed"
    echo "Please install Git first: https://git-scm.com/download/linux"
    exit 1
fi

echo "✓ Git found"
echo ""

# Navigate to script directory
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$SCRIPT_DIR"

# Check if .git exists
if [ ! -d ".git" ]; then
    echo "🔄 Initializing Git repository..."
    git init
    git add .
    git commit -m "Forex ProTips Frontend - Initial commit"
    git branch -M main
    
    echo ""
    echo "❗ Important: Add your GitHub remote"
    echo "   Run: git remote add origin https://github.com/bismarkotabil130/forex.git"
    echo ""
    exit 0
fi

# Build frontend
echo "📦 Building production bundle..."
cd frontend
npm run build
if [ $? -ne 0 ]; then
    echo "❌ Build failed"
    exit 1
fi
cd ..

echo "✅ Build successful!"
echo ""

# Prepare for push
echo "🔄 Preparing for deployment..."
git add .
git commit -m "Deploy: Production build - $(date)"

# Push to GitHub
echo ""
echo "📤 Pushing to GitHub..."
echo "   This will upload your code to GitHub Pages"
echo ""
echo "   Repository: https://github.com/bismarkotabil130/forex"
echo "   Live URL: https://bismarkotabil130.github.io/forex/"
echo ""

git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Deployment successful!"
    echo ""
    echo "🌐 Your site will be live at:"
    echo "   https://bismarkotabil130.github.io/forex/"
    echo ""
    echo "⏱️  Wait 2-3 minutes for GitHub Pages to build"
    echo "   Then refresh the link above"
    echo ""
else
    echo ""
    echo "❌ Push failed. Check your GitHub credentials:"
    echo "   https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens"
    echo ""
fi
