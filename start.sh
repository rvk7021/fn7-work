#!/bin/bash

# Scout Micro Module - Quick Start Script
# This script starts both frontend and backend services (Node.js)

echo "🚀 Starting Scout Micro Module..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Check if node_modules exists for frontend
if [ ! -d "node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    npm install
    echo ""
fi

# Check if node_modules exists for backend
if [ ! -d "backend-node/node_modules" ]; then
    echo "📦 Installing backend dependencies..."
    cd backend-node
    npm install
    cd ..
    echo ""
else
    echo "✅ Backend dependencies found"
    echo ""
fi

# Check if .env files exist
if [ ! -f ".env" ]; then
    echo "⚠️  Warning: .env file not found in root directory"
    echo "   Please copy .env.example to .env and configure Firebase credentials"
    echo ""
fi

if [ ! -f "backend-node/.env" ]; then
    echo "⚠️  Warning: backend-node/.env file not found"
    echo "   Default Exa API key will be used"
    echo ""
fi

echo "🔧 Starting Node.js backend server on port 8000..."
cd backend-node

# Start backend in background with logging
nohup npm start > server.log 2>&1 &
BACKEND_PID=$!
echo "📝 Backend logs: backend-node/server.log"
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
echo "✅ Scout is running! (Node.js Backend)"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📊 Backend API:  http://localhost:8000"
echo "📊 Health Check: http://localhost:8000/api/health"
echo "🌐 Frontend App: http://localhost:3000"
echo ""
echo "📝 Logs:"
echo "   Backend:  backend-node/server.log"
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

