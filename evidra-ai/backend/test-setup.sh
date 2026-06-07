#!/bin/bash

# EVIDRA AI - Quick Start & Test Script

echo "🚀 Evidra AI - System Extraction Test Suite"
echo "==========================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ Error: package.json not found${NC}"
    echo "Please run this script from the backend directory:"
    echo "  cd backend"
    exit 1
fi

echo -e "${YELLOW}Checking prerequisites...${NC}"
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js not installed${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Node.js $(node -v)${NC}"

# Check npm
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm not installed${NC}"
    exit 1
fi
echo -e "${GREEN}✓ npm $(npm -v)${NC}"

# Check .env file
if [ ! -f ".env" ]; then
    echo -e "${YELLOW}⚠️  .env file not found - creating template${NC}"
    cat > .env << 'EOF'
PORT=4000
NODE_ENV=development

MONGODB_URI=mongodb://localhost:27017/Evidra

# Providers
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
GROK_API_KEY=YOUR_GROK_API_KEY

# Uploads
MAX_FILE_SIZE_MB=25
UPLOAD_DIR=./uploads
LOG_DIR=./logs
REPORT_FALLBACK_DIR=./reports
AUDIT_FALLBACK_DIR=./auditLogs
EOF
    echo -e "${RED}Please update .env with your API keys${NC}"
    exit 1
fi
echo -e "${GREEN}✓ .env file exists${NC}"

# Check API keys
if grep -q "YOUR_GEMINI_API_KEY" .env || grep -q "GEMINI_API_KEY=$" .env; then
    echo -e "${RED}❌ GEMINI_API_KEY not configured${NC}"
    exit 1
fi
echo -e "${GREEN}✓ GEMINI_API_KEY configured${NC}"

echo ""
echo -e "${YELLOW}Installing dependencies...${NC}"
npm install --silent

echo ""
echo -e "${YELLOW}Creating required directories...${NC}"
mkdir -p uploads logs reports auditLogs

echo ""
echo -e "${GREEN}✓ All prerequisites met!${NC}"
echo ""
echo "============================================================"
echo "Ready to test System Extraction (Level 1)"
echo "============================================================"
echo ""
echo "Option 1: Run direct extraction test"
echo "  node tests/systemExtraction.test.js"
echo ""
echo "Option 2: Start the server and test via API"
echo "  npm run dev"
echo "  # Then in another terminal:"
echo "  # curl -X POST http://localhost:4000/api/upload \\"
echo "  #   -F \"files=@tests/sample_docs/sample1.md\""
echo ""
echo "Option 3: Run Jest tests"
echo "  npm test"
echo ""
echo "For detailed guide, see: LEVEL1_GUIDE.md"
echo ""
