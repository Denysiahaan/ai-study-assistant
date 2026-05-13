#!/bin/bash

echo "========================================"
echo "AI-Powered Study Assistant"
echo "========================================"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
    echo ""
fi

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "WARNING: .env file not found!"
    echo "Please create a .env file with your OpenAI API key."
    echo "Example: VITE_OPENAI_API_KEY=sk-your-key-here"
    echo ""
    read -p "Press enter to continue..."
fi

echo "Starting development server..."
echo ""
npm run dev
