@echo off
REM Scout Micro Module - Quick Start Script (Windows)
REM This script starts both frontend and backend services (Node.js)

echo 🚀 Starting Scout Micro Module...
echo.

REM Check if node_modules exists for frontend
if not exist "node_modules\" (
    echo 📦 Installing frontend dependencies...
    call npm install
    echo.
)

REM Check if node_modules exists for backend
if not exist "backend-node\node_modules\" (
    echo 📦 Installing backend dependencies...
    cd backend-node
    call npm install
    cd ..
    echo.
) else (
    echo ✅ Backend dependencies found
    echo.
)

REM Check if .env files exist
if not exist ".env" (
    echo ⚠️  Warning: .env file not found in root directory
    echo    Please copy .env.example to .env and configure Firebase credentials
    echo.
)

if not exist "backend-node\.env" (
    echo ⚠️  Warning: backend-node\.env file not found
    echo    Default Exa API key will be used
    echo.
)

echo 🔧 Starting Node.js backend server on port 8000...
start "Scout Backend (Node.js)" cmd /k "cd backend-node && npm start"

REM Wait a moment for backend to start
timeout /t 3 /nobreak > nul

echo ⚛️  Starting frontend development server...
start "Scout Frontend" cmd /k "npm start"

echo.
echo ✅ Both services are starting! (Node.js Backend)
echo.
echo 📊 Backend API: http://localhost:8000
echo 📊 Health Check: http://localhost:8000/api/health
echo 🌐 Frontend: http://localhost:3000
echo.
echo Press any key to exit this window (services will continue running)
pause > nul

