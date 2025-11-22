#!/bin/bash

# Script để restart NestJS backend

echo "🔄 Restarting NestJS Backend..."

# Kill existing backend processes
echo "Stopping existing backend processes..."
pkill -f "nest start" || true
pkill -f "node.*nest" || true
sleep 2

# Change to backend directory
cd "$(dirname "$0")/backend" || exit 1

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Start backend
echo "🚀 Starting backend on port 3002..."
npm run start:dev

