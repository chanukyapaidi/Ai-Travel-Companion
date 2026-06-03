# 🚀 AI Travel Companion - Getting Started

Welcome to AI Travel Companion! This guide will help you get the application up and running in under 10 minutes.

## 📋 Prerequisites

Before starting, make sure you have:
- Node.js 18+ installed
- Git installed
- MongoDB Atlas account (free tier available)
- API Keys:
  - OpenAI API key
  - Google Maps API key
  - OpenWeather API key

## ⚡ Quick Start (5 minutes)

### 1. Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env with your API keys
# Required keys:
# - MONGODB_URI
# - JWT_SECRET (generate any random string)
# - OPENAI_API_KEY
# - GOOGLE_MAPS_API_KEY
# - WEATHER_API_KEY

# Start backend server
npm run dev
```

Backend runs on `http://localhost:5000`

### 2. Frontend Setup

```bash
# In another terminal, navigate to frontend
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Start frontend dev server
npm run dev
```

Frontend runs on `http://localhost:5173`

### 3. Access the Application

Open your browser and go to: `http://localhost:5173`

## 🎯 First Steps

1. **Register a new account**
   - Click "Sign Up" on landing page
   - Fill in name, email, password
   - Click "Create Account"

2. **Explore the Dashboard**
   - View your trips summary
   - Check statistics

3. **Create Your First Trip**
   - Click "New Trip" button
   - Fill in trip details:
     - Destination
     - Dates
     - Budget
     - Travel style
     - Interests
   - Click "Create"

4. **Generate AI Itinerary**
   - Click "Generate Itinerary" button
   - Wait for AI to generate personalized plan
   - Review and customize if needed

5. **Chat with AI Assistant**
   - Go to "Chat AI" section
   - Ask questions about your trip
   - Get instant travel advice

## 📁 Key Files to Know

### Backend
- `backend/src/server.js` - Main server file
- `backend/src/models/` - Database schemas
- `backend/src/routes/` - API endpoints
- `backend/src/services/aiService.js` - AI integration
- `backend/package.json` - Dependencies

### Frontend
- `frontend/src/App.tsx` - Main app component
- `frontend/src/pages/` - Page components
- `frontend/src/services/` - API integration
- `frontend/src/context/store.ts` - Global state
- `frontend/package.json` - Dependencies

## 🔑 API Keys Setup

### OpenAI
1. Go to [platform.openai.com](https://platform.openai.com)
2. Sign up/login
3. Create API key
4. Add to `.env` as `OPENAI_API_KEY`

### Google Maps
1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create new project
3. Enable Maps API
4. Create API key
5. Add to `.env` as `GOOGLE_MAPS_API_KEY`

### OpenWeather
1. Go to [openweathermap.org/api](https://openweathermap.org/api)
2. Sign up/login
3. Create API key
4. Add to `.env` as `WEATHER_API_KEY`

### MongoDB
1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create account and project
3. Create M0 cluster (free)
4. Create database user
5. Get connection string
6. Add to `.env` as `MONGODB_URI`

## 🧪 Testing the Application

### Test User Credentials
```
Email: test@example.com
Password: TestPassword123
```

Create your own account during signup.

### Test Features
- [ ] Register and login
- [ ] Create a trip
- [ ] Generate AI itinerary
- [ ] Add expense
- [ ] Chat with AI
- [ ] Add to favorites
- [ ] Update profile

## 📊 Database Seeding (Optional)

To populate sample data:

```bash
cd backend
npm run seed
```

(Seed script can be created for faster testing)

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check if port 5000 is in use
# Try different port:
PORT=5001 npm run dev

# Check MongoDB connection
# Verify MONGODB_URI in .env
```

### Frontend won't start
```bash
# Check if port 5173 is in use
# Try different port:
npm run dev -- --port 3000

# Clear node_modules and reinstall
rm -rf node_modules
npm install
npm run dev
```

### API calls failing
```bash
# Check if backend is running
# Verify VITE_API_URL in .env.local
# Check browser console for errors
```

### AI features not working
```bash
# Verify OpenAI API key is valid
# Check rate limiting isn't triggered
# Look at backend logs for errors
```

## 📚 Documentation

- [Backend README](./backend/README.md) - Detailed backend docs
- [Frontend README](./frontend/README.md) - Detailed frontend docs
- [Main README](./README.md) - Project overview
- [Deployment Guide](./DEPLOYMENT.md) - Deploy to production

## 🚀 Next Steps

1. **Customize the UI**
   - Edit colors in `frontend/tailwind.config.ts`
   - Modify components in `frontend/src/components/`

2. **Add More Features**
   - Implement expense sharing
   - Add photo uploads
   - Create social features

3. **Deploy**
   - Follow [DEPLOYMENT.md](./DEPLOYMENT.md)
   - Deploy backend to Render
   - Deploy frontend to Vercel

4. **Monitor**
   - Set up error tracking (Sentry)
   - Configure analytics
   - Monitor API usage

## 💡 Pro Tips

1. **Use VS Code with these extensions**
   - ES7+ React/Redux/React-Native snippets
   - Tailwind CSS IntelliSense
   - REST Client
   - MongoDB for VS Code

2. **Useful commands**
   ```bash
   # Format code
   npm run lint

   # Type checking
   npm run type-check

   # Build for production
   npm run build
   ```

3. **Environment files**
   - Never commit `.env` files
   - Keep `.env.example` updated
   - Use different values for dev and prod

4. **Testing endpoints**
   - Use VS Code REST Client
   - Create `.rest` files for API testing
   - Example: `requests.rest` file in backend

## 📞 Getting Help

1. Check the relevant README file
2. Look at error messages in terminal
3. Review browser console (F12)
4. Check backend logs
5. Create a GitHub issue

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB University](https://university.mongodb.com)
- [OpenAI API Docs](https://platform.openai.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

## ✅ Checklist for First Run

- [ ] Node.js 18+ installed
- [ ] Git installed
- [ ] Cloned repository
- [ ] API keys obtained
- [ ] `.env` files created and filled
- [ ] Backend dependencies installed
- [ ] Frontend dependencies installed
- [ ] Backend running on port 5000
- [ ] Frontend running on port 5173
- [ ] Can access http://localhost:5173
- [ ] Can register and login
- [ ] Can create a trip
- [ ] Can chat with AI

## 🎉 Success!

If you've completed all steps, you have:
- ✅ Full-stack application running locally
- ✅ AI integration working
- ✅ Database connected
- ✅ Frontend and backend communicating

You're ready to start customizing and deploying!

---

**Need more help?** Check the detailed READMEs or create a GitHub issue.

Happy travels! ✈️
