#!/bin/bash

echo ""
echo "╔════════════════════════════════════════════════════╗"
echo "║     🚀 FOREX DASHBOARD - QUICK START              ║"
echo "╚════════════════════════════════════════════════════╝"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null
then
    echo "❌ Node.js/npm not found!"
    echo ""
    echo "Please install Node.js from: https://nodejs.org"
    echo "Or on Mac: brew install node"
    echo "Or on Linux: sudo apt install nodejs npm"
    exit 1
fi

echo "✅ Node.js found:"
node --version

echo ""
echo "📦 Installing dependencies..."
echo ""

npm install

if [ $? -ne 0 ]; then
    echo "❌ Installation failed!"
    exit 1
fi

echo ""
echo "╔════════════════════════════════════════════════════╗"
echo "║     Dependencies installed successfully!           ║"
echo "║     Starting Forex Dashboard Server...             ║"
echo "╚════════════════════════════════════════════════════╝"
echo ""

sleep 2

npm start
