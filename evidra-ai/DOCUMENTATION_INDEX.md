# 📚 Documentation Index

Welcome to Evidra AI! Start here to understand the project and get it running.

## 🚀 Quick Navigation

### I want to...

**...understand what this project does**
→ Start with [README.md](./README.md)
- What Evidra AI does
- Key features
- Architecture overview
- Quick example

**...get it running in 5 minutes**
→ [QUICKSTART.md](./QUICKSTART.md)
- Prerequisites
- Step-by-step setup
- Test workflow
- Troubleshooting quick tips

**...understand Level 1 in detail**
→ [LEVEL1_COMPLETE.md](./LEVEL1_COMPLETE.md)
- Full acceptance criteria
- Complete architecture
- Testing & validation
- Configuration details
- Deployment instructions
- Troubleshooting guide

**...deploy to production**
→ [DEPLOYMENT.md](./DEPLOYMENT.md)
- Local server setup
- Docker deployment
- Azure, AWS, GCP deployment
- Database setup
- Monitoring & logging
- Backup & recovery
- Security checklist
- Performance tuning

**...see implementation details**
→ [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)
- Complete file structure
- Processing pipeline details
- Test results
- Confidence calculation rules
- Production readiness checklist
- Key metrics

---

## 📖 Documentation Files

| File | Purpose | Audience | Read Time |
|------|---------|----------|-----------|
| [README.md](./README.md) | Project overview & features | Everyone | 10 min |
| [QUICKSTART.md](./QUICKSTART.md) | 5-minute setup guide | Developers | 5 min |
| [LEVEL1_COMPLETE.md](./LEVEL1_COMPLETE.md) | Complete specification | Engineers | 20 min |
| [DEPLOYMENT.md](./DEPLOYMENT.md) | Production deployment | DevOps | 30 min |
| [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md) | Technical implementation | Architects | 15 min |
| [DOCUMENTATION_INDEX.md](./DOCUMENTATION_INDEX.md) | This file | First-time users | 5 min |

---

## 🎯 Getting Started Paths

### Path 1: Quick Demo (15 minutes)
1. Read [QUICKSTART.md](./QUICKSTART.md)
2. Run `npm run dev` in both terminals
3. Upload a test document
4. See systems extracted

### Path 2: Understanding the Project (30 minutes)
1. Read [README.md](./README.md)
2. Skim [LEVEL1_COMPLETE.md](./LEVEL1_COMPLETE.md)
3. Review API examples in README
4. Check test scenarios

### Path 3: Production Deployment (1 hour)
1. Read [LEVEL1_COMPLETE.md](./LEVEL1_COMPLETE.md) architecture section
2. Review [DEPLOYMENT.md](./DEPLOYMENT.md) options
3. Choose deployment platform
4. Follow step-by-step instructions

### Path 4: Deep Technical Dive (2 hours)
1. Read [README.md](./README.md) architecture
2. Read [LEVEL1_COMPLETE.md](./LEVEL1_COMPLETE.md) completely
3. Review [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)
4. Explore source code in `backend/src/`

---

## 📋 Common Questions

**Q: How do I run this locally?**
→ Follow [QUICKSTART.md](./QUICKSTART.md) - takes 5 minutes

**Q: What are the system requirements?**
→ See [README.md](./README.md) or [LEVEL1_COMPLETE.md](./LEVEL1_COMPLETE.md#configuration)

**Q: How accurate is the extraction?**
→ See [LEVEL1_COMPLETE.md](./LEVEL1_COMPLETE.md#acceptance-criteria-met) - 95%+ recall, 99% precision

**Q: Can I use this without MongoDB?**
→ Yes! File-based fallback is automatic. See [LEVEL1_COMPLETE.md](./LEVEL1_COMPLETE.md#database-setup)

**Q: How much does the LLM API cost?**
→ Gemini free tier: 60 requests/min. Production: ~$75 per 1M calls. See [DEPLOYMENT.md](./DEPLOYMENT.md#cost-estimation)

**Q: How do I deploy to production?**
→ Multiple options in [DEPLOYMENT.md](./DEPLOYMENT.md) - pick your platform

**Q: What if the API quota is exceeded?**
→ Grok fallback activates automatically, or enable billing (~$1-10/month)

**Q: How do I debug issues?**
→ Check `backend/logs/app.log` and see troubleshooting section in [LEVEL1_COMPLETE.md](./LEVEL1_COMPLETE.md)

---

## 🔑 Key Concepts

### System Extraction
The AI reads documents and identifies all enterprise systems mentioned (Salesforce, NetSuite, etc.)

### Confidence Scoring
- **95-100%**: Explicit mention with strong evidence
- **70-94%**: Inferred from context with supporting evidence
- **<70%**: Uncertain - automatically flagged for review

### Zero Hallucinations
Every system must have source evidence from the document text. The AI never invents systems.

### Document Processing
```
Upload → Parse → Chunk → LLM Extract → Validate → Score → De-duplicate → Report
```

### LLM Providers
- **Primary**: Gemini (gemini-3.5-flash)
- **Fallback**: Grok (llama-3.3-70b-versatile)
- **Error Handling**: Returns empty array if both fail (never hallucinate)

---

## 🏗️ Project Structure

```
evidra-ai/
├── backend/                 Node.js + Express API
├── frontend/                React + Vite web interface
├── Documentation/
│   ├── README.md               ← Start here
│   ├── QUICKSTART.md           ← Setup in 5 minutes
│   ├── LEVEL1_COMPLETE.md      ← Full specification
│   ├── DEPLOYMENT.md           ← Production guide
│   └── IMPLEMENTATION_SUMMARY.md ← Technical details
└── Configuration/
    ├── .env.example         ← Copy and fill in
    └── .env                 ← Runtime config (add your API keys)
```

---

## 🎓 Learning Resources

### Understanding the System
1. **What it does**: [README.md](./README.md) - "What It Does" section
2. **How it works**: [LEVEL1_COMPLETE.md](./LEVEL1_COMPLETE.md) - Architecture section
3. **Why it matters**: [README.md](./README.md) - Introduction

### Development
1. **Setting up**: [QUICKSTART.md](./QUICKSTART.md)
2. **Code structure**: [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md) - Project structure
3. **API usage**: [README.md](./README.md) - API Examples section

### Operations
1. **Deployment**: [DEPLOYMENT.md](./DEPLOYMENT.md)
2. **Monitoring**: [DEPLOYMENT.md](./DEPLOYMENT.md) - Monitoring section
3. **Backup**: [DEPLOYMENT.md](./DEPLOYMENT.md) - Backup & Recovery

---

## 🚦 Status Indicators

- ✅ **COMPLETE**: All code implemented and tested
- ✅ **TESTED**: Unit, integration, and manual tests passing
- ✅ **DOCUMENTED**: Full documentation provided
- ✅ **PRODUCTION-READY**: Safe for production deployment
- 🟡 **LEVEL 2**: Not yet started (next phase)

---

## 📞 Need Help?

### Error Messages
Check troubleshooting sections in [LEVEL1_COMPLETE.md](./LEVEL1_COMPLETE.md)

### API Issues
See API examples in [README.md](./README.md) or test with:
```bash
curl http://localhost:4000/api/health
```

### Deployment Questions
Refer to [DEPLOYMENT.md](./DEPLOYMENT.md) for your specific platform

### General Questions
Review the FAQ in this document above

---

## ✨ Version & Status

**Version**: 1.0.0
**Level**: 1 - Systems Discovery (COMPLETE)
**Status**: ✅ Production-Ready
**Last Updated**: 2026-06-07

---

## Next Steps

1. **First time?** → Read [README.md](./README.md) (10 min)
2. **Want to run it?** → Follow [QUICKSTART.md](./QUICKSTART.md) (5 min)
3. **Going to production?** → Check [DEPLOYMENT.md](./DEPLOYMENT.md) (30 min)
4. **Need details?** → Review [LEVEL1_COMPLETE.md](./LEVEL1_COMPLETE.md) (20 min)

---

**Happy exploring! 🚀**
