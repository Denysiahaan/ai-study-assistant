@echo off
echo ========================================
echo AI-Powered Study Assistant
echo ========================================
echo.

REM Check if node_modules exists
if not exist "node_modules\" (
    echo Installing dependencies...
    call npm install
    echo.
)

REM Check if .env exists
if not exist ".env" (
    echo WARNING: .env file not found!
    echo Please create a .env file with your OpenAI API key.
    echo Example: VITE_OPENAI_API_KEY=sk-your-key-here
    echo.
    pause
)

echo Starting development server...
echo.
call npm run dev
