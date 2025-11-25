@echo off
REM Scout Micro Module - Quick Start Script (Windows)
REM This script starts both frontend and backend services

echo 🚀 Starting Scout Micro Module...
echo.

REM Check if node_modules exists
if not exist "node_modules\" (
    echo 📦 Installing frontend dependencies...
    call npm install
    echo.
)

REM Check if backend venv exists
if not exist "backend\venv\" (
    echo 🐍 Setting up Python virtual environment...
    cd backend
    python -m venv venv
    call venv\Scripts\activate
    echo 📦 Installing Python dependencies...
    pip install --upgrade pip
    pip install -r requirements.txt
    cd ..
    echo.
) else (
    echo 🐍 Python virtual environment found
    echo 📦 Checking Python dependencies...
    cd backend
    call venv\Scripts\activate
    pip install -r requirements.txt --quiet
    cd ..
    echo.
)

REM Check if .env files exist
if not exist ".env" (
    echo ⚠️  Warning: .env file not found in root directory
    echo    Please copy .env.example to .env and configure Firebase credentials
    echo.
)

if not exist "backend\.env" (
    echo ⚠️  Warning: backend\.env file not found
    echo    Please create backend\.env with your Exa API key
    echo.
)

echo 🔧 Starting backend server on port 8000...
start "Scout Backend" cmd /k "cd backend && venv\Scripts\activate && uvicorn app.main:app --reload --port 8000"

REM Wait a moment for backend to start
timeout /t 3 /nobreak > nul

echo ⚛️  Starting frontend development server...
start "Scout Frontend" cmd /k "npm start"

echo.
echo ✅ Both services are starting!
echo.
echo 📊 Backend API: http://localhost:8000
echo 📊 API Docs: http://localhost:8000/docs
echo 🌐 Frontend: http://localhost:3000
echo.
echo Press any key to exit this window (services will continue running)
pause > nul

