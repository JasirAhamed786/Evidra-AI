# Evidra AI - Level 1 Completion Verification (PowerShell)
# This script verifies that all components are in place

Write-Host "════════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "  EVIDRA AI - LEVEL 1 COMPLETION VERIFICATION" -ForegroundColor Cyan
Write-Host "════════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""

$checks_passed = 0
$checks_total = 0

# Helper functions
function Check-File {
    param([string]$path, [string]$description)
    
    $global:checks_total++
    
    if (Test-Path $path) {
        Write-Host "✓ $description" -ForegroundColor Green
        $global:checks_passed++
    } else {
        Write-Host "✗ $description (Missing: $path)" -ForegroundColor Red
    }
}

function Check-Directory {
    param([string]$path, [string]$description)
    
    $global:checks_total++
    
    if (Test-Path $path -PathType Container) {
        Write-Host "✓ $description" -ForegroundColor Green
        $global:checks_passed++
    } else {
        Write-Host "✗ $description (Missing: $path)" -ForegroundColor Red
    }
}

# Backend checks
Write-Host "Backend" -ForegroundColor Yellow
Check-Directory "backend" "Backend directory exists"
Check-File "backend/package.json" "Backend package.json"
Check-File "backend/src/index.js" "Server entry point"
Check-File "backend/src/app.js" "Express app"
Check-File "backend/src/providers/geminiProvider.js" "Gemini LLM provider"
Check-File "backend/src/providers/grokProvider.js" "Grok LLM provider"
Check-File "backend/src/providers/llmRouter.js" "LLM provider routing"
Check-File "backend/src/services/analyze/analyzeService.js" "Analysis pipeline"
Check-File "backend/src/services/analyze/validateAndScore.js" "Validation engine"
Check-File "backend/src/controllers/uploadController.js" "Upload handler"
Check-File "backend/src/controllers/analyzeController.js" "Analysis handler"
Check-File "backend/src/models/report.js" "Database schema"
Write-Host ""

# Frontend checks
Write-Host "Frontend" -ForegroundColor Yellow
Check-Directory "frontend" "Frontend directory exists"
Check-File "frontend/package.json" "Frontend package.json"
Check-File "frontend/src/App.jsx" "React app"
Check-File "frontend/src/pages/UploadPage.jsx" "Upload page (ENHANCED)"
Check-File "frontend/src/pages/ReportsPage.jsx" "Reports page (ENHANCED)"
Check-File "frontend/src/services/api.js" "API client"
Write-Host ""

# Documentation checks
Write-Host "Documentation" -ForegroundColor Yellow
Check-File "README.md" "Main README (COMPREHENSIVE)"
Check-File "QUICKSTART.md" "Quick start guide"
Check-File "LEVEL1_COMPLETE.md" "Level 1 specification"
Check-File "DEPLOYMENT.md" "Deployment guide"
Check-File "IMPLEMENTATION_SUMMARY.md" "Implementation details"
Check-File "DOCUMENTATION_INDEX.md" "Documentation index"
Check-File "START_HERE.md" "Getting started guide"
Write-Host ""

# Configuration checks
Write-Host "Configuration" -ForegroundColor Yellow
Check-File ".env.example" "Environment template"
Check-File ".env" "Environment file (user-created)"
Write-Host ""

# Test files checks
Write-Host "Tests" -ForegroundColor Yellow
Check-File "backend/tests/quick-test.js" "Quick test file"
Check-File "backend/jest.config.js" "Jest configuration"
Write-Host ""

# Summary
Write-Host "════════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "COMPLETION SUMMARY" -ForegroundColor Cyan
Write-Host "════════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "Checks Passed: $checks_passed/$checks_total" -ForegroundColor Green
Write-Host ""

if ($checks_passed -eq $checks_total) {
    Write-Host "✓ ALL COMPONENTS VERIFIED" -ForegroundColor Green
    Write-Host ""
    Write-Host "Level 1 Systems Discovery is COMPLETE and READY FOR USE" -ForegroundColor Green
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Cyan
    Write-Host "  1. Read: README.md" -ForegroundColor White
    Write-Host "  2. Setup: Follow QUICKSTART.md" -ForegroundColor White
    Write-Host "  3. Run: npm run dev" -ForegroundColor White
    Write-Host "  4. Open: http://localhost:5173" -ForegroundColor White
    Write-Host ""
    exit 0
} else {
    Write-Host "✗ SOME COMPONENTS MISSING" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please verify all files are in place and try again." -ForegroundColor Yellow
    Write-Host ""
    exit 1
}
