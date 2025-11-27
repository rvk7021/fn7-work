#!/bin/bash

echo "╔════════════════════════════════════════════════════════╗"
echo "║     Starting Scout Backend (Node.js)                   ║"
echo "╚════════════════════════════════════════════════════════╝"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
  echo "📦 Installing dependencies..."
  npm install
  echo ""
fi

# Start the server
echo "🚀 Starting server on port 8000..."
npm start

