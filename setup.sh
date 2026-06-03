#!/bin/bash

# AI Travel Companion - Setup Script
# This script automates the setup process

set -e

echo "🚀 AI Travel Companion - Setup Script"
echo "======================================"
echo ""

# Check Node.js
echo "✓ Checking Node.js..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js 18+"
    exit 1
fi
echo "✓ Node.js version: $(node -v)"
echo ""

# Setup Backend
echo "📦 Setting up Backend..."
cd backend

if [ ! -f .env ]; then
    echo "  Creating .env file..."
    cp .env.example .env
    echo "  ⚠️  Please edit backend/.env with your API keys"
fi

echo "  Installing dependencies..."
npm install --silent

echo "✓ Backend setup complete!"
echo ""

# Setup Frontend
echo "📦 Setting up Frontend..."
cd ../frontend

if [ ! -f .env.local ]; then
    echo "  Creating .env.local file..."
    cp .env.example .env.local
    echo "  ✓ Frontend config created"
fi

echo "  Installing dependencies..."
npm install --silent

echo "✓ Frontend setup complete!"
echo ""

# Summary
echo "======================================"
echo "✅ Setup Complete!"
echo "======================================"
echo ""
echo "Next steps:"
echo "1. Edit backend/.env with your API keys"
echo "2. Run backend:  cd backend && npm run dev"
echo "3. Run frontend: cd frontend && npm run dev"
echo "4. Open http://localhost:5173"
echo ""
echo "For detailed instructions, see GETTING_STARTED.md"
