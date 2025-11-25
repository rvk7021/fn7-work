#!/bin/bash

# Scout Micro Module - Quick Start Script
# This script starts both frontend and backend services

echo "🚀 Starting Scout Micro Module..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    npm install
    echo ""
fi

# Detect Python version and use appropriate one
if command -v python3.13 &> /dev/null; then
    PYTHON_CMD="python3.13"
    echo "✅ Found Python 3.13"
elif command -v python3.12 &> /dev/null; then
    PYTHON_CMD="python3.12"
    echo "✅ Found Python 3.12"
elif command -v python3.11 &> /dev/null; then
    PYTHON_CMD="python3.11"
    echo "✅ Found Python 3.11"
else
    PYTHON_CMD="python3"
    echo "⚠️  Using default python3 (may cause issues with Python 3.14+)"
fi

# Check if backend venv exists
if [ ! -d "backend/venv" ]; then
    echo "🐍 Setting up Python virtual environment with $PYTHON_CMD..."
    cd backend
    $PYTHON_CMD -m venv venv
    source venv/bin/activate
    echo "📦 Installing Python dependencies..."
    pip install --upgrade pip
    pip install -r requirements.txt
    cd ..
    echo ""
else
    echo "🐍 Python virtual environment found"
    echo "📦 Checking Python dependencies..."
    cd backend
    source venv/bin/activate
    pip install -r requirements.txt --quiet 2>/dev/null || pip install -r requirements.txt
    cd ..
    echo ""
fi

# Check if .env files exist
if [ ! -f ".env" ]; then
    echo "⚠️  Warning: .env file not found in root directory"
    echo "   Please copy .env.example to .env and configure Firebase credentials"
    echo ""
fi

if [ ! -f "backend/.env" ]; then
    echo "⚠️  Warning: backend/.env file not found"
    echo "   Please create backend/.env with your Exa API key"
    echo ""
fi

echo "🔧 Starting backend server on port 8000..."
cd backend

# Ensure venv is activated
if [ -f "venv/bin/activate" ]; then
    source venv/bin/activate
else
    echo "❌ Error: Virtual environment not found!"
    exit 1
fi

# Check if uvicorn is installed
if ! command -v uvicorn &> /dev/null; then
    echo "⚠️  uvicorn not found. Installing dependencies..."
    pip install -r requirements.txt
fi

# Start backend in background with logging
nohup uvicorn app.main:app --reload --port 8000 > uvicorn.log 2>&1 &
BACKEND_PID=$!
echo "📝 Backend logs: backend/uvicorn.log"
cd ..

# Wait for backend to start
echo "⏳ Waiting for backend to start..."
for i in {1..10}; do
    if curl -s http://localhost:8000/api/health > /dev/null 2>&1; then
        echo "✅ Backend started successfully!"
        break
    fi
    echo -n "."
    sleep 1
done
echo ""

# Final check
if curl -s http://localhost:8000/api/health > /dev/null 2>&1; then
    echo "✅ Backend is running!"
else
    echo "⚠️  Backend is still starting... (check backend/uvicorn.log if issues persist)"
fi

echo ""
echo "⚛️  Starting frontend development server..."
echo "📝 Frontend will open automatically in your browser"
npm start &
FRONTEND_PID=$!

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ Scout is running!"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📊 Backend API:  http://localhost:8000"
echo "📊 API Docs:     http://localhost:8000/docs"
echo "🌐 Frontend App: http://localhost:3000"
echo ""
echo "📝 Logs:"
echo "   Backend:  backend/uvicorn.log"
echo "   Frontend: This terminal"
echo ""
echo "🛑 To stop: Press Ctrl+C"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Cleanup function
cleanup() {
    echo ""
    echo "🛑 Stopping services..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    echo "✅ Services stopped"
    exit 0
}

# Wait for user interrupt
trap cleanup INT TERM
wait

