# Deployment Guide - Task Tracker

## Free Deployment Options

This guide covers deploying your Task Tracker app for FREE using **Render** (recommended) and alternative platforms.

---

## Option 1: Deploy to Render (Recommended - Easiest)

### Step 1: Prepare Your Code

✅ Your code is already prepared! The app uses:
- Environment variable for PORT (works on Render)
- Dynamic API URL (works in production)

### Step 2: Create a GitHub Account (if you don't have one)

1. Go to https://github.com
2. Click "Sign up" in the top right
3. Create a free account
4. Verify your email

### Step 3: Create a GitHub Repository

1. Log in to GitHub
2. Click the "+" icon in the top right → "New repository"
3. Repository name: `task-tracker` (or any name you like)
4. Description: "Full-stack Task Tracker application"
5. Choose **Public** (free accounts need public repos for free hosting)
6. **DO NOT** check "Initialize with README"
7. Click "Create repository"

### Step 4: Upload Your Code to GitHub

**Option A: Using GitHub Desktop (Easiest for beginners)**

1. Download GitHub Desktop: https://desktop.github.com
2. Install and sign in
3. Click "File" → "Add Local Repository"
4. Click "Choose" and select your "Task Tracker" folder
5. Click "Publish repository"
6. Make sure it's set to "Public"
7. Click "Publish repository"

**Option B: Using Git Command Line**

Open PowerShell/Terminal in your project folder and run:

```bash
git init
git add .
git commit -m "Initial commit - Task Tracker app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/task-tracker.git
git push -u origin main
```

(Replace `YOUR_USERNAME` with your GitHub username)

### Step 5: Create Render Account

1. Go to https://render.com
2. Click "Get Started for Free"
3. Sign up with your GitHub account (recommended) or email
4. Verify your email if needed

### Step 6: Deploy on Render

1. Once logged in, click "New +" button in the top right
2. Select "Web Service"
3. Connect your GitHub account if not already connected
4. Find and select your `task-tracker` repository
5. Click "Connect"

### Step 7: Configure Your Web Service

Fill in the following:

- **Name**: `task-tracker` (or any name)
- **Region**: Choose closest to you (e.g., "Oregon (US West)")
- **Branch**: `main` (or `master` if that's your branch)
- **Root Directory**: Leave empty (or `./` if needed)
- **Runtime**: `Node`
- **Build Command**: Leave empty (or `npm install` if needed)
- **Start Command**: `npm start`
- **Plan**: Select **Free**

### Step 8: Deploy

1. Scroll down and click "Create Web Service"
2. Render will start building your app (takes 2-5 minutes)
3. You'll see build logs in real-time
4. Once done, you'll see "Your service is live at: https://your-app-name.onrender.com"

### Step 9: Access Your App

1. Click on the provided URL
2. Your Task Tracker app is now live! 🎉

**Note**: Free tier on Render spins down after 15 minutes of inactivity. First load after inactivity may take 30-60 seconds.

---

## Option 2: Deploy to Railway (Alternative)

### Step 1-4: Same as Render (GitHub setup)

### Step 5: Create Railway Account

1. Go to https://railway.app
2. Click "Start a New Project"
3. Sign up with GitHub (recommended)

### Step 6: Deploy on Railway

1. Click "New Project"
2. Select "Deploy from GitHub repo"
3. Choose your `task-tracker` repository
4. Railway will auto-detect Node.js and deploy
5. Click on the service → Settings → Generate Domain
6. Your app will be live at: `https://your-app-name.up.railway.app`

---

## Option 3: Deploy to Fly.io (Alternative)

### Step 1-4: Same as Render (GitHub setup)

### Step 5: Install Fly CLI

```bash
# Windows (PowerShell)
iwr https://fly.io/install.ps1 -useb | iex
```

### Step 6: Create Fly.io Account

1. Go to https://fly.io
2. Sign up for free
3. Install Fly CLI (see above)

### Step 7: Deploy

```bash
fly launch
# Follow the prompts
fly deploy
```

---

## Option 4: Deploy to Vercel (Frontend) + Render (Backend)

If you want to separate frontend and backend:

1. Deploy backend to Render (follow Option 1)
2. Update `public/script.js` API_URL to your Render backend URL
3. Deploy frontend to Vercel:
   - Go to https://vercel.com
   - Import your GitHub repo
   - Set build command: (none needed)
   - Set output directory: `public`
   - Deploy

---

## Troubleshooting

### Issue: App shows "Failed to load tasks"

**Solution**: 
- Check that your API URL in `public/script.js` uses `window.location.origin`
- Make sure CORS is enabled in `server.js` (it is ✅)
- Check Render logs for errors

### Issue: Build fails on Render

**Solution**:
- Make sure `package.json` has correct `start` script: `"start": "node server.js"`
- Check that all dependencies are listed in `package.json`
- Review build logs in Render dashboard

### Issue: Port already in use error

**Solution**: 
- The code already uses `process.env.PORT || 3000` ✅
- Render automatically sets PORT environment variable

### Issue: Tasks not persisting

**Solution**:
- On free tiers, file storage may reset on redeploy
- Consider upgrading to paid tier or using a database (MongoDB Atlas free tier)

---

## Important Notes

1. **Free Tier Limitations**:
   - Render: Spins down after 15 min inactivity
   - Railway: Limited hours per month
   - Fly.io: Limited resources

2. **Data Persistence**:
   - Current setup uses `tasks.json` file
   - On free tiers, this may reset on redeploy
   - For production, consider MongoDB Atlas (free tier available)

3. **Custom Domain**:
   - Free tiers usually include subdomain
   - Custom domains available on paid plans

---

## Quick Checklist

- [ ] Code pushed to GitHub
- [ ] Render/Railway account created
- [ ] Repository connected
- [ ] Web service created
- [ ] App deployed successfully
- [ ] App accessible via URL
- [ ] Test adding/viewing tasks

---

## Need Help?

- Render Docs: https://render.com/docs
- Railway Docs: https://docs.railway.app
- GitHub Docs: https://docs.github.com

Good luck with your deployment! 🚀
