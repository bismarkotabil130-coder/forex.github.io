#!/bin/bash

# Forex ProTips - Complete Startup Script for Mac/Linux
# Starts both Backend (port 3000) and Frontend (port 5173)

echo ""
echo "╔════════════════════════════════════════════════════╗"
echo "║  🚀 FOREX PROTIPS - STARTING APPLICATION           ║"
echo "║  Frontend: http://localhost:5173                   ║"
echo "║  Backend:  http://localhost:3000                   ║"
echo "╚════════════════════════════════════════════════════╝"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Error: Node.js is not installed"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js found:"
node --version

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ Error: npm is not installed"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✓ npm found:"
npm --version
echo ""

# Navigate to project root
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$SCRIPT_DIR"

# Check if node_modules exists, if not install dependencies
if [ ! -d "node_modules" ]; then
    echo "📦 Installing backend dependencies..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ Failed to install backend dependencies"
        exit 1
    fi
fi

# Check if frontend/node_modules exists, if not install dependencies
if [ ! -d "frontend/node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    cd frontend
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ Failed to install frontend dependencies"
        exit 1
    fi
    cd ..
fi

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "🛑 Stopping servers..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    wait
    echo "✅ Servers stopped"
}

# Trap CTRL+C and call cleanup
trap cleanup EXIT INT TERM

# Start the backend
echo ""
echo "🔄 Starting Backend Server (port 3000)..."
npm run start &
BACKEND_PID=$!

# Give backend time to start
sleep 2

# Start the frontend
echo "🔄 Starting Frontend Server (port 5173)..."
(cd frontend && npm run dev) &
FRONTEND_PID=$!

echo ""
echo "✅ Both servers started successfully!"
echo ""
echo "📍 Access the application:"
echo "   Frontend: http://localhost:5173"
echo "   Backend:  http://localhost:3000/api/health"
echo ""
echo "💡 Press Ctrl+C to stop both servers"
echo ""

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
