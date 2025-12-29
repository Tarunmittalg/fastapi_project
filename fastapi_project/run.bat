@echo off
REM FastAPI Application Startup Script for Windows

echo =========================================
echo   FastAPI CRUD Application Launcher
echo =========================================
echo.

REM Check if virtual environment exists
if not exist "venv\" (
    echo Virtual environment not found!
    echo Creating virtual environment...
    python -m venv venv
    echo Virtual environment created
)

REM Activate virtual environment
echo Activating virtual environment...
call venv\Scripts\activate.bat

REM Check if .env file exists
if not exist ".env" (
    echo .env file not found!
    echo Copying .env.example to .env...
    copy .env.example .env
    echo Please edit .env file with your configuration
    echo.
)

echo.
echo =========================================
echo Starting FastAPI Application...
echo =========================================
echo.
echo Access the application at:
echo    Home:      http://localhost:8000/
echo    Login:     http://localhost:8000/login
echo    Signup:    http://localhost:8000/signup
echo    Dashboard: http://localhost:8000/crud
echo    API Docs:  http://localhost:8000/docs
echo.
echo Press Ctrl+C to stop the server
echo =========================================
echo.

REM Start the FastAPI server
cd Backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
