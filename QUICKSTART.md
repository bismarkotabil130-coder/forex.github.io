# 🚀 Quick Start - Forex ProTips Frontend

Get your professional forex platform running in minutes!

## 5-Minute Setup

### Step 1: Install Dependencies (2 min)

**Windows (PowerShell):**
```powershell
cd C:\Users\bisma\Desktop\forex
npm install
cd frontend
npm install
cd ..
```

**Mac/Linux (Terminal):**
```bash
cd ~/Desktop/forex
npm install
cd frontend
npm install
cd ..
```

### Step 2: Start Both Servers (1 min)

**Windows Users:**
```bash
STARTDEV.bat
```

**Mac/Linux Users:**
```bash
chmod +x STARTDEV.sh  # Only first time
./STARTDEV.sh
```

### Step 3: Open in Browser (instant!)

Open your browser and visit:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3000/api/health

✅ **Congratulations!** Your Forex ProTips platform is live!

---

## 💡 What's Running

| Component | URL | Port | Status |
|-----------|-----|------|--------|
| Frontend (React/Vite) | http://localhost:5173 | 5173 | ✅ Running |
| Backend (Node.js) | http://localhost:3000 | 3000 | ✅ Running |
| API Health Check | http://localhost:3000/api/health | 3000 | ✅ Healthy |

---

## 🎯 Next Steps

### 1️⃣ Add Your First Article

From your terminal, add a test article:

```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{
    "type": "forex_news",
    "title": "EUR/USD Breaks Key Resistance Level",
    "content": "EUR/USD has successfully broken above 1.0850 resistance. Key levels to watch: 1.0900, 1.0950.",
    "tags": ["EUR/USD", "Technical Analysis", "Breakout"],
    "pair": "EUR/USD"
  }'
```

Refresh your frontend - the article appears!

### 2️⃣ Customize Colors & Branding

Edit `frontend/tailwind.config.js` to change:
- Background colors (slate-950)
- Long/up color (forex-long = green)
- Short/down color (forex-short = red)
- Fonts and typography

### 3️⃣ Set Up AdSense

1. Get your AdSense ID from Google
2. Update `frontend/index.html` - replace `ca-pub-xxxxxxxxxxxxxxxx`
3. Replace `<AdSensePlaceholder />` components with real AdSense code

### 4️⃣ Deploy to Production

See [FRONTEND_SETUP.md](./FRONTEND_SETUP.md) for full deployment options.

---

## ✨ Key Features

✅ **Financial Dark Mode** - Professional slate background  
✅ **Responsive Design** - Mobile, tablet, desktop perfect  
✅ **SEO Optimized** - Dynamic meta tags, structured data  
✅ **AdSense Ready** - Pre-configured ad spaces  
✅ **Fast Performance** - Vite optimized, Core Web Vitals ready  
✅ **Local Backend** - Connect to your Node.js server  
✅ **Magazine Layout** - Featured articles, trending pairs sidebar  

---

## 🔧 Manual Server Startup (if .bat/.sh scripts fail)

**Terminal 1 - Backend:**
```bash
cd C:\Users\bisma\Desktop\forex
npm run start
```

**Terminal 2 - Frontend:**
```bash
cd C:\Users\bisma\Desktop\forex\frontend
npm run dev
```

---

## 🐛 Troubleshooting

### "Port 3000 already in use"
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>
```

### "Can't find module 'express'"
```bash
cd C:\Users\bisma\Desktop\forex
npm install
```

### "Frontend can't connect to backend"
1. Ensure backend is running on port 3000
2. Check `frontend/.env.local` exists
3. Verify `VITE_API_URL=http://localhost:3000`

### Articles not showing
1. Add test data first (see "Add Your First Article" above)
2. Check browser console (F12) for errors
3. Verify backend is responding: http://localhost:3000/api/articles

---

## 📊 API Examples

### Fetch All Articles
```bash
curl http://localhost:3000/api/articles
```

### Fetch Single Article
```bash
curl http://localhost:3000/api/articles/1
```

### Publish New Article
```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{
    "type": "forex_news",
    "title": "Your Title",
    "content": "Your content",
    "tags": ["tag1", "tag2"],
    "pair": "EUR/USD"
  }'
```

---

## 📚 Full Documentation

See [FRONTEND_SETUP.md](./FRONTEND_SETUP.md) for:
- Complete installation guide
- API endpoint documentation
- Deployment instructions
- Advanced customization
- Production optimization

---

## 🎨 Project Structure

```
forex/
├── STARTDEV.bat          ← Windows startup
├── STARTDEV.sh           ← Mac/Linux startup
├── FRONTEND_SETUP.md     ← Full documentation
├── server.js             ← Backend API
├── frontend/
│   ├── src/
│   │   ├── pages/        ← Homepage, Article page
│   │   ├── components/   ← Header, Footer, Cards
│   │   └── services/     ← API client
│   ├── index.html        ← HTML template
│   └── package.json      ← Frontend deps
└── package.json          ← Backend deps
```

---

## 🌟 You're All Set!

Your professional forex platform is ready:
- ✅ React frontend with Tailwind CSS
- ✅ SEO optimized with dynamic meta tags
- ✅ AdSense placeholders ready
- ✅ Connected to local Node.js backend
- ✅ Magazine-style article layout
- ✅ Responsive mobile design

**Start adding content and grow your forex community!** 🚀

---

**Questions?** Check [FRONTEND_SETUP.md](./FRONTEND_SETUP.md) for detailed documentation.
