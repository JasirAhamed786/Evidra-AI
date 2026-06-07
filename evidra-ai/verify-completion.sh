#!/usr/bin/env bash
# Evidra AI - Level 1 Completion Verification
# This script verifies that all components are in place

echo "════════════════════════════════════════════════════════════════"
echo "  EVIDRA AI - LEVEL 1 COMPLETION VERIFICATION"
echo "════════════════════════════════════════════════════════════════"
echo ""

# Color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

checks_passed=0
checks_total=0

# Helper function
check_file() {
    checks_total=$((checks_total + 1))
    if [ -f "$1" ]; then
        echo -e "${GREEN}✓${NC} $2"
        checks_passed=$((checks_passed + 1))
    else
        echo -e "${RED}✗${NC} $2 (Missing: $1)"
    fi
}

check_dir() {
    checks_total=$((checks_total + 1))
    if [ -d "$1" ]; then
        echo -e "${GREEN}✓${NC} $2"
        checks_passed=$((checks_passed + 1))
    else
        echo -e "${RED}✗${NC} $2 (Missing: $1)"
    fi
}

# Backend checks
echo "${YELLOW}Backend${NC}"
check_dir "backend" "Backend directory exists"
check_file "backend/package.json" "Backend package.json"
check_file "backend/src/index.js" "Server entry point"
check_file "backend/src/app.js" "Express app"
check_file "backend/src/providers/geminiProvider.js" "Gemini LLM provider"
check_file "backend/src/providers/grokProvider.js" "Grok LLM provider"
check_file "backend/src/providers/llmRouter.js" "LLM provider routing"
check_file "backend/src/services/analyze/analyzeService.js" "Analysis pipeline"
check_file "backend/src/services/analyze/validateAndScore.js" "Validation engine"
check_file "backend/src/controllers/uploadController.js" "Upload handler"
check_file "backend/src/controllers/analyzeController.js" "Analysis handler"
check_file "backend/src/models/report.js" "Database schema"
echo ""

# Frontend checks
echo "${YELLOW}Frontend${NC}"
check_dir "frontend" "Frontend directory exists"
check_file "frontend/package.json" "Frontend package.json"
check_file "frontend/src/App.jsx" "React app"
check_file "frontend/src/pages/UploadPage.jsx" "Upload page"
check_file "frontend/src/pages/ReportsPage.jsx" "Reports page"
check_file "frontend/src/services/api.js" "API client"
echo ""

# Documentation checks
echo "${YELLOW}Documentation${NC}"
check_file "README.md" "Main README"
check_file "QUICKSTART.md" "Quick start guide"
check_file "LEVEL1_COMPLETE.md" "Level 1 specification"
check_file "DEPLOYMENT.md" "Deployment guide"
check_file "IMPLEMENTATION_SUMMARY.md" "Implementation details"
check_file "DOCUMENTATION_INDEX.md" "Documentation index"
check_file "START_HERE.md" "Getting started guide"
echo ""

# Configuration checks
echo "${YELLOW}Configuration${NC}"
check_file ".env.example" "Environment template"
echo ""

# Test files checks
echo "${YELLOW}Tests${NC}"
check_file "backend/tests/quick-test.js" "Quick test file"
check_file "backend/jest.config.js" "Jest configuration"
echo ""

# Summary
echo "════════════════════════════════════════════════════════════════"
echo "COMPLETION SUMMARY"
echo "════════════════════════════════════════════════════════════════"
echo "Checks Passed: ${GREEN}${checks_passed}/${checks_total}${NC}"
echo ""

if [ $checks_passed -eq $checks_total ]; then
    echo -e "${GREEN}✓ ALL COMPONENTS VERIFIED${NC}"
    echo ""
    echo "Level 1 Systems Discovery is COMPLETE and READY FOR USE"
    echo ""
    echo "Next steps:"
    echo "  1. Read: README.md"
    echo "  2. Setup: Follow QUICKSTART.md"
    echo "  3. Run: npm run dev"
    echo "  4. Open: http://localhost:5173"
    echo ""
    exit 0
else
    echo -e "${RED}✗ SOME COMPONENTS MISSING${NC}"
    echo ""
    echo "Please verify all files are in place and try again."
    echo ""
    exit 1
fi
