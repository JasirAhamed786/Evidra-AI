@echo off
REM EVIDRA AI - Quick Start & Test Script for Windows

echo.
echo 🚀 Evidra AI - System Extraction Test Suite
echo ===========================================
echo.

REM Check if we're in the right directory
if not exist "package.json" (
    echo ❌ Error: package.json not found
    echo Please run this script from the backend directory:
    echo   cd backend
    exit /b 1
)

echo Checking prerequisites...
echo.

REM Check Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js not installed
    exit /b 1
)
for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
echo ✓ Node.js %NODE_VERSION%

REM Check npm
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ npm not installed
    exit /b 1
)
for /f "tokens=*" %%i in ('npm -v') do set NPM_VERSION=%%i
echo ✓ npm %NPM_VERSION%

REM Check .env file
if not exist ".env" (
    echo ⚠️  .env file not found - creating template
    (
        echo PORT=4000
        echo NODE_ENV=development
        echo.
        echo MONGODB_URI=mongodb://localhost:27017/Evidra
        echo.
        echo # Providers
        echo GEMINI_API_KEY=YOUR_GEMINI_API_KEY
        echo GROK_API_KEY=YOUR_GROK_API_KEY
        echo.
        echo # Uploads
        echo MAX_FILE_SIZE_MB=25
        echo UPLOAD_DIR=./uploads
        echo LOG_DIR=./logs
        echo REPORT_FALLBACK_DIR=./reports
        echo AUDIT_FALLBACK_DIR=./auditLogs
    ) > .env
    echo ❌ Please update .env with your API keys
    exit /b 1
)
echo ✓ .env file exists

REM Check API keys
findstr /M "YOUR_GEMINI_API_KEY" .env >nul
if %ERRORLEVEL% EQU 0 (
    echo ❌ GEMINI_API_KEY not configured
    exit /b 1
)
echo ✓ GEMINI_API_KEY configured

echo.
echo Installing dependencies...
call npm install --silent

echo.
echo Creating required directories...
if not exist "uploads" mkdir uploads
if not exist "logs" mkdir logs
if not exist "reports" mkdir reports
if not exist "auditLogs" mkdir auditLogs

echo.
echo ✓ All prerequisites met!
echo.
echo ============================================================
echo Ready to test System Extraction (Level 1)
echo ============================================================
echo.
echo Option 1: Run direct extraction test
echo   node tests/systemExtraction.test.js
echo.
echo Option 2: Start the server and test via API
echo   npm run dev
echo   REM Then in another terminal:
echo   REM curl -X POST http://localhost:4000/api/upload ^
echo   REM   -F "files=@tests/sample_docs/sample1.md"
echo.
echo Option 3: Run Jest tests
echo   npm test
echo.
echo For detailed guide, see: LEVEL1_GUIDE.md
echo.

pause
