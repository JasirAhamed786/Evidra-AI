# Quick Start Guide

Get Evidra AI running in 5 minutes.

## Prerequisites
- Node.js 18+
- Gemini API key (free): https://ai.google.dev
- (Optional) MongoDB

## Setup

### 1. Get API Keys
```bash
# Get Gemini API key (free tier available)
# Visit: https://ai.google.dev/
# Copy your API key
```

### 2. Configure Environment
```bash
cd backend
cp ../.env.example .env  # or create .env manually
```

Edit `backend/.env`:
```env
PORT=4000
NODE_ENV=development
GEMINI_API_KEY=your_key_here
GROK_API_KEY=your_key_here
MONGODB_URI=mongodb://localhost:27017/Evidra
```

### 3. Install Dependencies
```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 4. Start Services

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Listening on port 4000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
# Listening on port 5173
```

### 5. Test

Open http://localhost:5173 in browser

**Test workflow:**
1. Go to **Upload** page
2. Create a test document with:
   ```
   Our company uses Salesforce for CRM and NetSuite for ERP.
   We authenticate with OAuth2 and SAML.
   ```
3. Save as `test.txt`
4. Upload and analyze
5. See systems extracted with 95%+ confidence

---

## Key Features

✅ **Multiple document formats** - PDF, images, text, CSV, Markdown
✅ **Evidence-based extraction** - Every system must have source text
✅ **Confidence scoring** - 95%+ for explicit mentions, <70% flagged
✅ **Zero hallucinations** - Never invents systems
✅ **Dual LLM** - Gemini primary, Grok fallback
✅ **Production ready** - Database + file fallback, error handling

---

## What It Does

1. **Upload documents** containing information about enterprise systems
2. **AI extracts** all systems mentioned (Salesforce, NetSuite, etc.)
3. **Validates** each finding with evidence from text
4. **Scores** confidence based on evidence strength
5. **Outputs** structured JSON report with full metadata

---

## Example Output

```json
{
  "reportId": "484dcee5-...",
  "generatedAt": "2026-06-07T07:15:27.451Z",
  "systems": [
    {
      "name": "Salesforce",
      "category": "CRM",
      "confidence": 99,
      "sourceEvidence": "Our company uses Salesforce for CRM...",
      "authenticationMethod": "OAuth2",
      ...
    }
  ]
}
```

---

## Troubleshooting

**Frontend won't load?**
```bash
# Check frontend running
curl http://localhost:5173

# Rebuild if needed
cd frontend && npm run build
```

**API quota exceeded?**
```bash
# Enable billing at Google Cloud Console (~$1-10/month)
# Or wait 24 hours for free tier reset
# Or use Grok fallback (automatic)
```

**Database error?**
```bash
# File-based fallback activates automatically
# Or install MongoDB:
# MongoDB Community Edition: https://www.mongodb.com/try/download/community
```

---

## Next Steps

- [ ] Upload real company documents
- [ ] Review extracted systems
- [ ] Mark any low-confidence findings as reviewed
- [ ] Export report for integration planning
- [ ] Move to Level 2: Use Case Mapping

---

## Architecture

```
Frontend (React/Vite)
    ↓
Backend (Express/Node.js)
    ├─ Document Parser
    ├─ LLM Providers (Gemini/Grok)
    ├─ Validation Engine
    └─ Database (MongoDB + File Fallback)
```

---

For full documentation, see `LEVEL1_COMPLETE.md`
