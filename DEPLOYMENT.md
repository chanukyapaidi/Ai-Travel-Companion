# Deployment Guide for AI Travel Companion

## Prerequisites

- GitHub account
- Vercel account (free)
- Render account (free)
- MongoDB Atlas account (free M0 cluster)
- OpenAI API key
- Google Maps API key
- OpenWeather API key

## Step 1: Database Setup (MongoDB Atlas)

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up/login and create a project
3. Create a cluster (select M0 free tier)
4. Set IP whitelist to allow all (`0.0.0.0/0`)
5. Create database user with strong password
6. Get connection string: `mongodb+srv://user:password@cluster.mongodb.net/ai-travel-companion`
7. Save this for backend .env

## Step 2: Backend Deployment (Render)

1. Push backend code to GitHub in `/backend` folder

2. Go to [render.com](https://render.com)

3. Click "New +" → "Web Service"

4. Connect GitHub repository

5. Configuration:
   - Name: `ai-travel-companion-api`
   - Environment: `Node`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Region: Choose closest to you

6. Environment Variables (add in dashboard):
   ```
   NODE_ENV=production
   PORT=5000
   MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/ai-travel-companion
   JWT_SECRET=generate_random_string_here
   JWT_EXPIRE=7d
   OPENAI_API_KEY=sk-your-key-here
   OPENAI_MODEL=gpt-4
   GOOGLE_MAPS_API_KEY=your-key-here
   WEATHER_API_KEY=your-key-here
   CORS_ORIGIN=https://your-frontend-domain.vercel.app
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX_REQUESTS=100
   ```

7. Click "Create Web Service"

8. Wait for deployment (takes 2-3 minutes)

9. Get your backend URL: `https://ai-travel-companion-api.onrender.com`

## Step 3: Frontend Deployment (Vercel)

1. Push frontend code to GitHub in `/frontend` folder

2. Go to [vercel.com](https://vercel.com)

3. Click "Add New..." → "Project"

4. Import GitHub repository

5. Configuration:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`

6. Environment Variables:
   ```
   VITE_API_URL=https://ai-travel-companion-api.onrender.com
   VITE_APP_NAME=AI Travel Companion
   ```

7. Click "Deploy"

8. Wait for deployment (takes 1-2 minutes)

9. Get your frontend URL: `https://ai-travel-companion-xxxx.vercel.app`

## Step 4: Update Backend CORS

1. Go to Render dashboard
2. Select your backend service
3. Update environment variable:
   ```
   CORS_ORIGIN=https://ai-travel-companion-xxxx.vercel.app
   ```
4. Manual Redeploy

## Step 5: Custom Domain (Optional)

### For Backend
1. In Render, go to Settings
2. Add custom domain
3. Update DNS records at domain provider

### For Frontend
1. In Vercel, go to Settings → Domains
2. Add custom domain
3. Follow DNS instructions

## Step 6: Monitoring & Maintenance

### Render Logs
- Available in dashboard under "Logs" tab
- Check for errors and performance

### Vercel Analytics
- Available in Vercel dashboard
- Monitor build times and page performance

### MongoDB Monitoring
- Atlas dashboard shows connection status
- Monitor data size and queries

## Step 7: SSL/HTTPS

Both Render and Vercel provide free SSL certificates automatically.

## Step 8: Cost Optimization

### Free Tier Usage
- **MongoDB**: M0 cluster (512MB storage, 100 connections)
- **Render**: $0/month for basic web service (free tier sleeps after 15 min inactivity)
- **Vercel**: $0/month for hobby projects

### Upgrade Path (if needed)
- MongoDB: $57/month for M10 cluster
- Render: $7/month for basic tier (always running)
- Vercel: $20/month for Pro plan

## Step 9: Environment Variables Security

**NEVER commit .env files to GitHub!**

Keep secrets safe:
- Use platform's environment variable settings
- Rotate API keys periodically
- Use service-specific API keys with minimal permissions

## Step 10: Testing After Deployment

1. Visit frontend URL
2. Test login/register
3. Create a test trip
4. Test chat functionality
5. Verify API calls in browser DevTools

## Troubleshooting

### Backend not responding
- Check Render logs
- Verify MongoDB URI is correct
- Check API keys are set
- Ensure CORS_ORIGIN matches frontend

### Frontend showing errors
- Check Vercel logs
- Verify VITE_API_URL points to backend
- Clear browser cache (Ctrl+Shift+Delete)

### API calls failing
- Open browser DevTools → Network tab
- Check response status and error message
- Verify backend is running

### Database connection issues
- Check IP whitelist in MongoDB Atlas
- Verify connection string
- Test connection string locally first

## Performance Tips

1. **Enable Redis caching** (future)
2. **Use CDN** for static assets (Vercel does this)
3. **Optimize images** before uploading
4. **Monitor database queries**
5. **Set up alerts** for errors

## Security Checklist

- ✅ All secrets in environment variables
- ✅ HTTPS enabled
- ✅ Rate limiting configured
- ✅ CORS properly configured
- ✅ JWT secret is strong
- ✅ Passwords are hashed

## Updating Deployment

### Backend
```bash
git push origin main
# Render automatically redeploys
```

### Frontend
```bash
git push origin main
# Vercel automatically redeploys
```

## Rollback

### Render
1. Dashboard → Deployments
2. Click previous deployment
3. Click "Redeploy"

### Vercel
1. Dashboard → Deployments
2. Click previous deployment
3. Click "..." → Promote to Production

## Support

- Render docs: [render.com/docs](https://render.com/docs)
- Vercel docs: [vercel.com/docs](https://vercel.com/docs)
- MongoDB docs: [docs.mongodb.com](https://docs.mongodb.com)
