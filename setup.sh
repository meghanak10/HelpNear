#!/bin/bash

echo "🚨 HelpNear Setup Script"
echo "========================"

# Check Node
if ! command -v node &> /dev/null; then
  echo "❌ Node.js is not installed. Please install Node.js 16+ from https://nodejs.org"
  exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
  echo "❌ npm install failed. Try deleting node_modules and running again."
  exit 1
fi

echo ""
echo "✅ All dependencies installed!"
echo ""
echo "🚀 Starting HelpNear..."
echo "   → App will open at http://localhost:3000"
echo ""
npm start
