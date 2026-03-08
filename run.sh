#!/bin/bash

# Function to handle cleanup of background processes on exit (Ctrl+C)
cleanup() {
    echo ""
    echo "🛑 Stopping Monte Carlo Project..."
    kill $BACKEND_PID 2>/dev/null
    exit
}

# Trap SIGINT (Ctrl+C) and SIGTERM
trap cleanup SIGINT SIGTERM

echo "🚀 Starting Monte Carlo Risk Simulation Project..."

# 0. Cleanup existing processes on ports 8000 and 5173
echo "🧹 Clearing existing processes on ports 8000 and 5173..."
fuser -k 8000/tcp 2>/dev/null
fuser -k 5173/tcp 2>/dev/null
sleep 1

# 1. Start Backend
echo "📡 Starting Backend (Flask) on port 8000..."
cd backend
if [ ! -d "venv" ]; then
    echo "❌ Error: Virtual environment 'venv' not found in backend directory."
    exit 1
fi
source venv/bin/activate
# Start python in background and save its PID
python app.py &
BACKEND_PID=$!
cd ..

# Wait a moment for backend to initialize
sleep 2

# 2. Start Frontend
echo "💻 Starting Frontend (Vite) on port 5173..."
cd frontend
if [ ! -d "node_modules" ]; then
    echo "📦 node_modules not found. Running npm install..."
    npm install
fi

# Run frontend in foreground
npm run dev -- --port 5173 --host 127.0.0.1
