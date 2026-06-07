# Deployment Guide - Level 1 Complete

Complete guide for deploying Evidra AI to production environments.

## Deployment Options

### Option 1: Local Server (Easiest)

#### Prerequisites
- Node.js 18+ installed
- Gemini API key (free)

#### Steps

**1. Setup**
```bash
# Clone/download project
cd evidra-ai

# Configure environment
cp .env.example .env
# Edit .env with GEMINI_API_KEY from https://ai.google.dev
```

**2. Install Dependencies**
```bash
# Backend
cd backend
npm install --production

# Frontend
cd ../frontend
npm install --production
```

**3. Build Frontend**
```bash
cd frontend
npm run build
# Creates dist/ folder
```

**4. Start Backend**
```bash
cd ../backend
NODE_ENV=production PORT=4000 npm start

# Runs on http://localhost:4000
```

**5. Access Application**
- Open http://localhost:4000/
- Frontend served from backend (dist/ folder)

#### System Requirements
- **CPU**: 2 cores minimum
- **RAM**: 512MB minimum (1GB recommended)
- **Disk**: 5GB (for uploads + reports)
- **Bandwidth**: 10 Mbps minimum

---

### Option 2: Docker Container

#### Prerequisites
- Docker installed
- Gemini API key

#### Steps

**1. Build Image**
```bash
cd evidra-ai
docker build -t evidra-ai:latest .
```

**2. Run Container**
```bash
docker run -d \
  --name evidra-ai \
  -p 4000:4000 \
  -e GEMINI_API_KEY=your_key \
  -e GROK_API_KEY=your_key \
  -e MONGODB_URI=your_mongo_uri \
  -v /var/evidra/uploads:/app/uploads \
  -v /var/evidra/reports:/app/reports \
  -v /var/evidra/logs:/app/logs \
  evidra-ai:latest
```

**3. Verify**
```bash
docker logs evidra-ai  # Check logs
curl http://localhost:4000/api/health  # Test
```

**4. Stop Container**
```bash
docker stop evidra-ai
docker rm evidra-ai
```

---

### Option 3: Azure App Service

#### Prerequisites
- Azure account
- Resource group created
- Gemini API key

#### Steps

**1. Create App Service**
```bash
az group create --name evidra-rg --location eastus
az appservice plan create --name evidra-plan --resource-group evidra-rg --sku B1
az webapp create --name evidra-ai --resource-group evidra-rg --plan evidra-plan --runtime "node:18"
```

**2. Deploy Code**
```bash
# Option A: Deploy from Git
az webapp deployment source config-zip -g evidra-rg -n evidra-ai --src /path/to/build.zip

# Option B: Deploy using GitHub Actions
# Set secrets in GitHub Actions
```

**3. Configure Environment Variables**
```bash
az webapp config appsettings set -g evidra-rg -n evidra-ai \
  --settings \
  PORT=8080 \
  GEMINI_API_KEY=your_key \
  MONGODB_URI=your_connection
```

**4. Start App**
```bash
az webapp start -g evidra-rg -n evidra-ai
```

**5. Access**
- URL: `https://evidra-ai.azurewebsites.net`

---

### Option 4: AWS EC2

#### Prerequisites
- AWS account with EC2 access
- Gemini API key
- SSH access to instance

#### Steps

**1. Launch EC2 Instance**
```bash
# AMI: Ubuntu 22.04 LTS
# Type: t3.medium minimum
# Security Group: Allow ports 80, 443, 4000
```

**2. Connect & Setup**
```bash
ssh -i key.pem ec2-user@instance-ip

# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PM2 (process manager)
sudo npm install -g pm2
```

**3. Deploy Application**
```bash
# Clone repository
git clone https://github.com/yourrepo/evidra-ai.git
cd evidra-ai

# Install dependencies
cd backend && npm install --production
cd ../frontend && npm install --production

# Build frontend
npm run build

# Configure environment
cp ../.env.example ../.env
# Edit .env with API keys
```

**4. Start with PM2**
```bash
cd backend
PM2_HOME=/var/pm2 pm2 start npm --name "evidra-ai" -- start
pm2 startup
pm2 save
```

**5. Setup Nginx Reverse Proxy**
```bash
sudo apt install nginx -y
sudo nano /etc/nginx/sites-available/default
```

Add:
```nginx
upstream evidra {
  server localhost:4000;
}

server {
  listen 80;
  server_name _;
  
  location / {
    proxy_pass http://evidra;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
  }
}
```

**6. Enable SSL (Recommended)**
```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d yourdomain.com
```

---

### Option 5: Vercel (Frontend) + Cloud Run (Backend)

#### Prerequisites
- Vercel account
- Google Cloud account
- GitHub repository

#### Steps

**1. Deploy Frontend to Vercel**
```bash
# From frontend directory
npm install -g vercel
vercel --prod
```

**2. Deploy Backend to Cloud Run**
```bash
# From backend directory
gcloud builds submit --tag gcr.io/PROJECT_ID/evidra-backend
gcloud run deploy evidra-backend \
  --image gcr.io/PROJECT_ID/evidra-backend \
  --platform managed \
  --region us-central1 \
  --set-env-vars GEMINI_API_KEY=your_key,GROK_API_KEY=your_key
```

**3. Connect Frontend to Backend**
- Update frontend API URL in Vercel environment variables
- Point to Cloud Run service URL

---

## Database Setup

### Option 1: File-Based (Default)
- No setup required
- Reports stored in `./reports/` folder
- Suitable for development and small deployments

### Option 2: MongoDB Atlas (Cloud)

**1. Create Cluster**
- Go to MongoDB Atlas
- Create free cluster
- Create database user
- Get connection string

**2. Configure**
```env
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/Evidra?retryWrites=true&w=majority
```

### Option 3: MongoDB Community (Self-Hosted)

**1. Install MongoDB**
```bash
# Ubuntu/Debian
sudo apt install mongodb-org -y
sudo systemctl start mongod
```

**2. Configure**
```env
MONGODB_URI=mongodb://localhost:27017/Evidra
```

---

## Monitoring & Logging

### Application Logs
```bash
# View logs
tail -f backend/logs/app.log

# Parse structured logs
grep '"event"' backend/logs/app.log | jq .
```

### Health Checks
```bash
# Simple health check
curl http://localhost:4000/api/health

# Detailed status
curl http://localhost:4000/api/logs | jq '.events | last'
```

### Performance Monitoring
- Memory: `ps aux | grep node`
- Disk: `du -sh reports/`
- CPU: Monitor in process manager (PM2, systemctl)

---

## Backup & Recovery

### Backup Strategy

**1. Application Code**
- Store in Git repository
- Use GitHub/GitLab for version control

**2. Reports & Data**
```bash
# Backup reports folder
tar -czf reports-backup-$(date +%Y%m%d).tar.gz reports/

# Backup MongoDB (if using)
mongodump --uri "mongodb://..." --out backup/
```

**3. Configuration**
- Keep .env in secure password manager
- Never commit secrets to Git
- Use environment variable management service

### Recovery Plan
1. Restore code from Git
2. Restore reports from backup
3. Restore environment variables from backup
4. Restart services

---

## Security Checklist

- [ ] HTTPS enabled (SSL/TLS certificate)
- [ ] API keys stored securely (not in Git)
- [ ] Rate limiting enabled
- [ ] CORS properly configured
- [ ] Database backups automated
- [ ] Log aggregation enabled
- [ ] Regular security updates applied
- [ ] Input validation enabled (Zod)
- [ ] Error responses don't leak sensitive info
- [ ] Firewall rules restrict access appropriately

---

## Scaling Considerations

### Horizontal Scaling
- Run multiple backend instances behind load balancer
- Use shared database (MongoDB Atlas)
- Use shared file storage (S3, Azure Blob)

### Vertical Scaling
- Increase instance size (CPU, RAM)
- Upgrade database tier
- Increase rate limits

### Optimization
- Enable caching (reports)
- Optimize LLM calls (batch processing)
- Use CDN for frontend assets

---

## Troubleshooting Deployments

### Application won't start
```bash
# Check logs
journalctl -u evidra-ai -n 50

# Verify port availability
lsof -i :4000

# Check environment variables
env | grep GEMINI
```

### API quota exceeded
- Enable billing in Google Cloud
- Or wait 24 hours for free tier reset
- Or use Grok fallback (automatic)

### Database connection failed
- Verify MONGODB_URI in .env
- Check firewall rules
- Confirm MongoDB is running
- File fallback activates automatically

### File uploads fail
- Check disk space: `df -h`
- Verify UPLOAD_DIR exists and writable
- Check file size limits in Nginx (if used)

---

## Performance Tuning

### Node.js
```bash
# Increase file descriptor limit
ulimit -n 65536

# Enable clustering (in code)
# Or use PM2 cluster mode:
pm2 start npm --name app -i max -- start
```

### Database
```bash
# Enable indexing on reportId
db.reports.createIndex({ "reportId": 1 })

# Set retention policy
db.reports.createIndex({ "generatedAt": 1 }, { expireAfterSeconds: 2592000 })
```

### Frontend
- Minify assets
- Enable gzip compression
- Use CDN for static files
- Enable browser caching

---

## Cost Estimation

### Free Tier
- Gemini API: 60 req/min free
- Cloud storage: <1GB
- Compute: ≤2 instances

### Production (Small)
- **Monthly Cost**: ~$20-50
- Gemini API: 1M calls/month = $0.075
- Server (Cloud Run/App Service): $10-30
- Database (MongoDB Atlas free): $0
- Storage: <$5

### Production (Medium)
- **Monthly Cost**: ~$100-200
- Compute: Dedicated instance
- Database: Shared Mongo cluster
- Storage: 50GB reports
- Monitoring & backups

---

## Support

- **Deployment issues?** Check logs and error messages
- **Performance problems?** See monitoring section above
- **Need help?** Review [README.md](./README.md) and [LEVEL1_COMPLETE.md](./LEVEL1_COMPLETE.md)

---

**Last Updated**: 2026-06-07
**Version**: 1.0.0
