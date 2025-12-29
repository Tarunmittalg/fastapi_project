#!/bin/bash

# FastAPI Application Startup Script

echo "========================================="
echo "  FastAPI CRUD Application Launcher"
echo "========================================="
echo ""

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "❌ Virtual environment not found!"
    echo "Creating virtual environment..."
    python3 -m venv venv
    echo "✅ Virtual environment created"
fi

# Activate virtual environment
echo "Activating virtual environment..."
source venv/bin/activate

# Check if dependencies are installed
if ! python -c "import fastapi" 2>/dev/null; then
    echo "❌ Dependencies not installed!"
    echo "Installing dependencies..."
    pip install -r Backend/requirements.txt
    echo "✅ Dependencies installed"
fi

# Check if .env file exists
if [ ! -f ".env" ]; then
    echo "⚠️  .env file not found!"
    echo "Copying .env.example to .env..."
    cp .env.example .env
    echo "✅ Please edit .env file with your configuration"
    echo ""
fi

echo ""
echo "========================================="
echo "Starting FastAPI Application..."
echo "========================================="
echo ""
echo "🌐 Access the application at:"
echo "   Home:      http://localhost:8000/"
echo "   Login:     http://localhost:8000/login"
echo "   Signup:    http://localhost:8000/signup"
echo "   Dashboard: http://localhost:8000/crud"
echo "   API Docs:  http://localhost:8000/docs"
echo ""
echo "Press Ctrl+C to stop the server"
echo "========================================="
echo ""

# Start the FastAPI server
cd Backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
