# Deployment Guide - AI Wiki Quiz Generator

This guide walks you through deploying the application to production using Render (backend) and Vercel (frontend).

## Prerequisites

- GitHub account
- Render account (free tier)
- Vercel account (free tier)
- Gemini API Key from [Google AI Studio](https://aistudio.google.com/app/apikey)
- Supabase project (already created in development)

## Part 1: Backend Deployment on Render

### Step 1: Push Code to GitHub

```bash
git init
git add .
git commit -m "Initial commit: AI Wiki Quiz Generator"
git remote add origin https://github.com/yourusername/ai-wiki-quiz-generator.git
git push -u origin main
```

### Step 2: Create Render Web Service

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure the service:

   **Name**: `ai-quiz-generator-api`

   **Region**: Choose closest to your users

   **Branch**: `main`

   **Root Directory**: Leave empty or set to `/`

   **Runtime**: `Python 3`

   **Build Command**:
   ```bash
   cd backend && pip install -r requirements.txt
   ```

   **Start Command**:
   ```bash
   cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT
   ```

   **Instance Type**: Free

### Step 3: Add Environment Variables on Render

In the "Environment" section, add:

```
GEMINI_API_KEY=your_actual_gemini_api_key
SUPABASE_URL=https://abbngxmuggvwwpkuvops.supabase.co
SUPABASE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Step 4: Deploy

1. Click "Create Web Service"
2. Wait for deployment (5-10 minutes)
3. Note your backend URL: `https://ai-quiz-generator-api.onrender.com`

### Step 5: Test Backend

Visit: `https://ai-quiz-generator-api.onrender.com/`

You should see:
```json
{
  "message": "AI Wiki Quiz Generator API",
  "status": "running"
}
```

## Part 2: Frontend Deployment on Vercel

### Step 1: Prepare for Vercel

Make sure your code is pushed to GitHub (done in Part 1).

### Step 2: Import to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Configure:

   **Framework Preset**: Vite

   **Root Directory**: `.` (leave as default)

   **Build Command**: `npm run build`

   **Output Directory**: `dist`

### Step 3: Add Environment Variable

In "Environment Variables" section:

```
VITE_API_URL=https://ai-quiz-generator-api.onrender.com
```

**Important**: Replace with your actual Render backend URL from Part 1.

### Step 4: Deploy

1. Click "Deploy"
2. Wait for deployment (2-3 minutes)
3. Your app will be live at: `https://your-project-name.vercel.app`

## Part 3: Post-Deployment Configuration

### Update CORS in Backend (if needed)

If you encounter CORS errors, update `backend/main.py`:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://your-project-name.vercel.app"  # Add your Vercel URL
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

Commit and push to trigger redeployment.

### Verify Supabase Connection

1. Go to your Supabase project dashboard
2. Navigate to "Database" → "Tables"
3. Confirm the `quizzes` table exists
4. Check RLS policies are enabled

## Part 4: Testing Production

### Test Backend API

```bash
curl https://ai-quiz-generator-api.onrender.com/history
```

Should return: `[]` or list of quizzes

### Test Full Flow

1. Visit your Vercel URL
2. Enter Wikipedia URL: `https://en.wikipedia.org/wiki/Python_(programming_language)`
3. Click "Generate Quiz"
4. Wait 15-20 seconds
5. Verify quiz displays correctly
6. Switch to "History" tab
7. Click "View Quiz" on the generated quiz

## Troubleshooting

### Backend Issues

**Error: "Module not found"**
- Check `requirements.txt` includes all dependencies
- Verify Build Command in Render

**Error: "Port already in use"**
- Use `$PORT` environment variable (Render provides this)
- Start command should include `--port $PORT`

**Error: "Database connection failed"**
- Verify Supabase credentials in Render environment variables
- Check Supabase project is not paused

### Frontend Issues

**Error: "Failed to fetch"**
- Verify `VITE_API_URL` is set correctly
- Check backend is running (visit backend URL)
- Update CORS settings in backend

**Build Error**
- Run `npm run build` locally to catch issues
- Check all imports are correct
- Verify all dependencies in `package.json`

### Performance Issues

**Render Free Tier Spin-down**
- Free tier apps sleep after 15 min inactivity
- First request may take 30-60 seconds to wake up
- Consider upgrading to paid tier for production

## Monitoring

### Render Logs

View logs in Render Dashboard → Your Service → Logs tab

### Vercel Logs

View logs in Vercel Dashboard → Your Project → Deployments → Click deployment

## Security Checklist

- [ ] Never commit `.env` file
- [ ] Use environment variables for all secrets
- [ ] Verify Supabase RLS policies are correct
- [ ] Test with invalid inputs
- [ ] Check error messages don't leak sensitive info

## Cost Breakdown (Free Tier)

- **Render**: Free (750 hrs/month)
- **Vercel**: Free (100GB bandwidth/month)
- **Supabase**: Free (500MB database, 2GB bandwidth)
- **Gemini API**: Free tier (60 requests/minute)

**Total Monthly Cost**: $0 for moderate usage

## Updating Production

### Backend Updates

```bash
git add backend/
git commit -m "Update backend"
git push origin main
```

Render auto-deploys on push.

### Frontend Updates

```bash
git add src/ frontend/
git commit -m "Update frontend"
git push origin main
```

Vercel auto-deploys on push.

## Custom Domain (Optional)

### Vercel Custom Domain

1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records as instructed

### Render Custom Domain

1. Go to Service Settings → Custom Domain
2. Add your domain
3. Update DNS records as instructed

## Production Checklist

- [ ] Backend deployed on Render
- [ ] Frontend deployed on Vercel
- [ ] Environment variables configured
- [ ] Database connected and accessible
- [ ] CORS configured correctly
- [ ] Quiz generation works end-to-end
- [ ] History feature works
- [ ] Mobile responsive
- [ ] Error handling works
- [ ] GitHub repository is public
- [ ] README includes live links

## Next Steps

1. Test thoroughly with multiple Wikipedia URLs
2. Monitor error logs for issues
3. Gather user feedback
4. Consider adding features:
   - Quiz sharing
   - Difficulty levels
   - Multiple languages
   - Export to PDF

---

**Need Help?**
- Render Docs: https://render.com/docs
- Vercel Docs: https://vercel.com/docs
- Supabase Docs: https://supabase.com/docs
