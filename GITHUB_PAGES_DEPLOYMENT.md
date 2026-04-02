# 🚀 GitHub Pages Deployment Guide

Your **Forex ProTips Frontend** is now configured for **automatic deployment to GitHub Pages**!

## 📋 Prerequisites

- ✅ GitHub account (free)
- ✅ Git installed locally
- ✅ Your project pushed to GitHub

## 🔄 Setup Steps

### Step 1: Initialize Git Repository

If you haven't already pushed to GitHub:

```bash
cd C:\Users\bisma\Desktop\forex
git init
git add .
git commit -m "Initial commit: Forex ProTips frontend"
git branch -M main
git remote add origin https://github.com/bismarkotabil130/forex.git
git push -u origin main
```

### Step 2: Enable GitHub Pages

1. Go to **GitHub.com** and log in
2. Navigate to your repository: `https://github.com/bismarkotabil130/forex`
3. Click **Settings** (gear icon)
4. Scroll to **Pages** section
5. Set **Source** to `Deploy from a branch`
6. Select branch: `gh-pages` (will be created automatically)
7. Click **Save**

### Step 3: Automatic Deployment

**The CI/CD pipeline will:**
- ✅ Automatically build on every push to `main`
- ✅ Deploy production build to `gh-pages` branch
- ✅ Make your site live at: `https://bismarkotabil130.github.io/forex/`

Or with custom domain: `https://forexprotips.com`

---

## 🌐 Access Your Site

Once deployed (wait 1-2 minutes):

**GitHub Pages URL:**
```
https://bismarkotabil130.github.io/forex/
```

**With Custom Domain (optional):**
```
https://forexprotips.com
```

---

## 🔧 Environment Configuration

### Development (Local)
```env
VITE_API_URL=http://localhost:3000
```
Used when running: `npm run dev`

### Production (GitHub Pages)
```env
VITE_API_URL=https://api.forexprotips.com
```
Used when running: `npm run build`

---

## 📝 Configuration Files

### `.github/workflows/deploy.yml`
Automatically builds and deploys on every push to `main`

### `.env.production`
Production variables (API URL, AdSense ID, etc.)

### `.env.development`
Local development variables

---

## 🔄 Deployment Workflow

```
You push to GitHub
       ↓
GitHub Actions triggered
       ↓
Installs dependencies
       ↓
Builds React app
       ↓
Deploys to gh-pages branch
       ↓
Live at GitHub Pages URL
```

---

## 🚀 Deploy Your Changes

### Push Updates to Live Site

```bash
# Make changes to your code
# Then:

git add .
git commit -m "Update: Your changes"
git push origin main
```

**Wait 1-2 minutes** → Changes live automatically!

---

## 🌍 Custom Domain Setup (Optional)

To use your own domain (e.g., forexprotips.com):

### Step 1: Update DNS Records

At your domain provider (GoDaddy, Namecheap, etc.):

**Add these DNS records:**
```
Type: A
Name: @
Value: 185.199.108.153
       185.199.109.153
       185.199.110.153
       185.199.111.153
```

OR (simpler):
```
Type: CNAME
Name: www
Value: bismarkotabil130.github.io
```

### Step 2: Configure GitHub Pages

1. Go to repo → **Settings** → **Pages**
2. Under "Custom domain", enter: `forexprotips.com`
3. Click **Save**
4. Wait 10-15 minutes for DNS propagation

---

## 🐛 Troubleshooting

### Site not showing after push?
1. Check workflow status: **Actions** tab
2. Wait 2-3 minutes for build to complete
3. Hard refresh browser (Ctrl+Shift+R)
4. Check for build errors in Actions logs

### 404 errors on article pages?
1. This is because of the base path `/forex/` in production
2. React Router should handle this automatically
3. If not, update routing in `App.jsx`:
```jsx
<BrowserRouter basename="/forex/">
  {/* routes */}
</BrowserRouter>
```

### API calls failing?
1. Update `VITE_API_URL` in `.env.production`
2. Ensure backend API is deployed and accessible
3. Check for CORS issues in browser console

### CSS/Images not loading?
1. Check base path in `vite.config.js` (should be `/forex/`)
2. Verify asset paths are relative
3. Check browser Network tab for 404s

---

## 📊 Monitor Deployment

### Check Deployment Status

1. Go to **Actions** tab
2. Click **Deploy to GitHub Pages**
3. View workflow run status

### View Deployment History

- All deployments shown in **Actions** tab
- Click any run to see logs
- Green checkmark = successful
- Red X = failed (check logs for errors)

---

## 🔐 Setting Backend API URL

### For GitHub Actions Secrets

If you want to use environment variables:

1. Go to repo → **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret**
3. Add: `VITE_API_URL` = `https://your-backend-api.com`
4. Workflow automatically uses it

---

## 📦 File Structure (Production Build)

```
frontend/dist/
├── index.html          (Entry point)
├── assets/
│   ├── js/            (React bundles)
│   └── css/           (Tailwind CSS)
├── favicon.ico
└── robots.txt
```

---

## 🎯 Next Steps

### Immediate
1. ✅ Push code to GitHub
2. ✅ Check Actions tab for deployment
3. ✅ Visit `https://bismarkotabil130.github.io/forex/`

### Short Term
1. Set up backend API on production server
2. Update `VITE_API_URL` in `.env.production`
3. Configure custom domain (optional)
4. Set up AdSense

### Long Term
1. Monitor analytics
2. Update content regularly
3. Optimize performance
4. Expand features

---

## 📚 Resources

- **GitHub Pages Docs**: https://pages.github.com/
- **Vite Deployment**: https://vitejs.dev/guide/static-deploy.html
- **React Router Browser**: https://reactrouter.com/en/main/router-components/browser-router

---

## ✅ You're Ready!

Your frontend is now:
- ✅ Production-ready
- ✅ Auto-deployed on push
- ✅ Accessible globally
- ✅ Optimized for web

**Next:** Deploy your backend and connect them together!

---

## 🎉 Live Site

Your Forex ProTips is now visible at:

### GitHub Pages:
```
https://bismarkotabil130.github.io/forex/
```

### Custom Domain (Setup Optional):
```
https://forexprotips.com
```

**Share the link with the world!** 🌍
