# 🎯 AI Travel Companion - Quick Reference Card

Print this page or bookmark it for quick access during development!

---

## ⚡ Essential Commands

### Backend Commands
```bash
# Setup
cd backend
npm install
cp .env.example .env

# Development
npm run dev              # Start dev server

# Production
npm run build
NODE_ENV=production npm start

# Utilities
npm run lint             # Run linter
npm run format           # Format code
```

### Frontend Commands
```bash
# Setup
cd frontend
npm install
cp .env.example .env.local

# Development
npm run dev              # Start dev server on port 5173

# Production
npm run build            # Build for production
npm run preview          # Preview production build

# Utilities
npm run lint             # Run linter
npm run type-check       # Check types
npm run format           # Format code
```

---

## 🗂️ Important File Locations

### Backend
| Item | Location |
|------|----------|
| Main entry | `backend/src/server.js` |
| Models | `backend/src/models/` |
| Controllers | `backend/src/controllers/` |
| Routes | `backend/src/routes/` |
| Services | `backend/src/services/` |
| Middleware | `backend/src/middleware/` |
| Utils | `backend/src/utils/` |
| Config | `backend/.env` |

### Frontend
| Item | Location |
|------|----------|
| Main component | `frontend/src/App.tsx` |
| Pages | `frontend/src/pages/` |
| Components | `frontend/src/components/` |
| API services | `frontend/src/services/` |
| Hooks | `frontend/src/hooks/` |
| State | `frontend/src/context/store.ts` |
| Types | `frontend/src/types/` |
| Config | `frontend/.env.local` |

---

## 🔑 Required API Keys

```
OPENAI_API_KEY          → https://platform.openai.com
GOOGLE_MAPS_API_KEY     → https://console.cloud.google.com
WEATHER_API_KEY         → https://openweathermap.org/api
MONGODB_URI             → https://www.mongodb.com/atlas
JWT_SECRET              → Any random string (generate one)
```

---

## 🚀 First 5 Minutes Setup

```bash
# 1. Backend setup
cd backend
npm install
cp .env.example .env
# Edit .env with API keys
npm run dev

# 2. Frontend setup (in new terminal)
cd frontend
npm install
cp .env.example .env.local
npm run dev

# 3. Open browser
# http://localhost:5173

# 4. Test it
# Register → Create trip → Use AI features
```

---

## 📍 Default Ports

| Service | Port |
|---------|------|
| Backend | 5000 |
| Frontend | 5173 |
| MongoDB | 27017 (local) |

---

## 🔗 Key URLs During Development

```
Frontend:     http://localhost:5173
Backend:      http://localhost:5000
API Health:   http://localhost:5000/api
API Docs:     Not implemented (add Swagger if needed)
```

---

## 📚 Documentation Quick Links

| Document | Purpose |
|----------|---------|
| WELCOME.md | Overview & getting started |
| GETTING_STARTED.md | Detailed quick start guide |
| README.md | Main project documentation |
| DEPLOYMENT.md | Deploy to production |
| FILE_INDEX.md | All files in project |
| PROJECT_SUMMARY.md | What was built |
| backend/README.md | Backend details |
| frontend/README.md | Frontend details |

---

## 🔐 Authentication Flow

```
User Register
    ↓
Database saves user (password hashed with bcryptjs)
    ↓
User Login
    ↓
Backend generates JWT token
    ↓
Frontend stores token in localStorage
    ↓
Each API request includes token in header
    ↓
Backend verifies token with middleware
    ↓
Access granted to protected routes
```

---

## 📡 API Endpoint Summary

### Authentication (5 endpoints)
```
POST   /api/auth/register        - Register new user
POST   /api/auth/login           - Login user
GET    /api/auth/me              - Get current user
PUT    /api/auth/profile         - Update profile
PUT    /api/auth/change-password - Change password
```

### Trips (7 endpoints)
```
GET    /api/trips               - Get all trips
POST   /api/trips               - Create trip
GET    /api/trips/:id           - Get trip details
PUT    /api/trips/:id           - Update trip
DELETE /api/trips/:id           - Delete trip
POST   /api/trips/generate-itinerary  - Generate with AI
GET    /api/trips/dashboard     - Get trip stats
```

### Expenses (5 endpoints)
```
POST   /api/expenses            - Add expense
GET    /api/expenses/:tripId    - Get expenses
PUT    /api/expenses/:id        - Update expense
DELETE /api/expenses/:id        - Delete expense
GET    /api/expenses/analytics  - Get analytics
```

### Favorites (5 endpoints)
```
POST   /api/favorites           - Add favorite
GET    /api/favorites           - Get favorites
PUT    /api/favorites/:id       - Update favorite
DELETE /api/favorites/:id       - Delete favorite
GET    /api/favorites/search    - Search favorites
```

### Chatbot (4 endpoints)
```
POST   /api/chatbot/chat        - Chat with AI
GET    /api/chatbot/tips        - Get destination tips
POST   /api/chatbot/packing     - Generate packing list
POST   /api/chatbot/visa        - Get visa info
```

### Other
```
GET    /api                     - API info
```

---

## 🛠️ Common Tasks

### Add New Page
```
1. Create file in frontend/src/pages/NewPage.tsx
2. Add route in frontend/src/App.tsx
3. Add navigation link in Header/Sidebar
```

### Add New API Endpoint
```
1. Create/update model if needed
2. Create/update controller function
3. Add route in routes file
4. Test with REST client
5. Add service function in frontend
```

### Add Environment Variable
```
Backend:   Add to backend/.env, reference with process.env.VARIABLE_NAME
Frontend:  Add to frontend/.env.local, reference with import.meta.env.VITE_VARIABLE_NAME
```

### Debug Issue
```
Backend:   Check server logs, verify .env, check MongoDB connection
Frontend:  Check browser console (F12), check network tab, review .env.local
```

---

## 🚀 Deployment Quick Reference

### Deploy Backend to Render
```
1. Create Render account
2. Push code to GitHub
3. Create new Web Service
4. Connect GitHub repo
5. Set environment variables
6. Deploy
```

### Deploy Frontend to Vercel
```
1. Create Vercel account
2. Push code to GitHub
3. Import project from GitHub
4. Set environment variables
5. Deploy (automatic on push)
```

### MongoDB Atlas Setup
```
1. Create account at mongodb.com/atlas
2. Create new cluster (M0 free tier)
3. Create database user
4. Get connection string
5. Add to backend/.env as MONGODB_URI
```

---

## 🔐 Security Checklist

- [ ] Never commit `.env` files
- [ ] Use HTTPS in production
- [ ] Validate all inputs
- [ ] Sanitize data before storing
- [ ] Use environment variables for secrets
- [ ] Implement rate limiting
- [ ] Set CORS properly
- [ ] Use helmet.js for headers
- [ ] Hash passwords with bcryptjs
- [ ] Use JWT for authentication

---

## 📊 Useful VS Code Extensions

```
ES7+ React/Redux/React-Native snippets
Tailwind CSS IntelliSense
MongoDB for VS Code
REST Client
Thunder Client
Prettier - Code formatter
ESLint
```

---

## 🐛 Debugging Tips

### Frontend Issues
```
F12 → Console tab → Look for red errors
F12 → Network tab → Check API responses
Check .env.local file
Check browser cache
Try hard refresh (Ctrl+Shift+R)
```

### Backend Issues
```
Check terminal output
Look for MongoDB connection errors
Check .env file is filled
Test API directly: curl http://localhost:5000/api
Check rate limiting not triggered
```

### API Integration Issues
```
Verify backend is running
Check API URL in frontend config
Verify token is sent in headers
Check CORS configuration
Test endpoint with REST client
```

---

## 💡 Pro Tips

1. **Use REST Client extension** to test APIs without Postman
2. **Keep dev console open** to catch errors early
3. **Use VS Code debugger** for backend debugging
4. **Create .rest files** for API testing
5. **Use Tailwind UI** plugins for component inspiration
6. **Save environment files** in password manager
7. **Test on mobile** for responsive design
8. **Use dark mode** while developing

---

## ⚡ Performance Tips

```
Frontend:
- Use React.lazy for code splitting
- Implement proper caching
- Optimize images
- Monitor bundle size
- Use dev tools to profile

Backend:
- Add indexes to frequently queried fields
- Implement pagination
- Cache responses where appropriate
- Monitor API response times
- Use connection pooling
```

---

## 📞 Quick Troubleshooting

| Problem | Quick Fix |
|---------|-----------|
| "Port already in use" | `lsof -i :5000` then `kill -9 <PID>` |
| "Cannot connect to MongoDB" | Check MongoDB URI, verify cluster is active |
| "Styles not loading" | Clear cache, rebuild, check Tailwind config |
| "API returning 401" | Check token, verify JWT_SECRET |
| "npm install failing" | Delete node_modules, clear npm cache, retry |
| "Types not working" | Run `npm run type-check`, check tsconfig |

---

## 📝 Git Commands for This Project

```bash
# Initial setup
git init
git add .
git commit -m "Initial commit: AI Travel Companion"

# Before deploying
git add .
git commit -m "Your feature description"
git push origin main

# Common patterns
git status                  # See changes
git log --oneline          # View commits
git branch -a              # See branches
```

---

## 🎯 Development Workflow

```
1. Create feature branch: git checkout -b feature/feature-name
2. Make changes to code
3. Test locally
4. Commit: git commit -m "Add feature description"
5. Push: git push origin feature/feature-name
6. Create Pull Request on GitHub
7. Merge when ready
8. Deploy from main branch
```

---

## 📱 Responsive Design Testing

```bash
# Frontend
npm run dev    # Open in desktop browser
F12            # Open DevTools
Ctrl+Shift+M   # Toggle device toolbar
# Test on different screen sizes
```

---

## 🚀 Zero to Production in 30 Minutes

```
0-5 min:    Setup backend (npm install, .env, npm run dev)
5-10 min:   Setup frontend (npm install, .env.local, npm run dev)
10-15 min:  Test locally (register, create trip, use AI)
15-20 min:  Deploy backend (Render)
20-25 min:  Deploy frontend (Vercel)
25-30 min:  Verify production works
```

---

## 🎓 Learning Resources

- [React Docs](https://react.dev)
- [Express Docs](https://expressjs.com)
- [MongoDB University](https://university.mongodb.com)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [OpenAI API Docs](https://platform.openai.com/docs)

---

## 🎉 Remember

- **Code quality** is more important than speed
- **Documentation** is part of code
- **Testing** catches bugs early
- **Security** can't be an afterthought
- **Performance** matters to users
- **Have fun** while building!

---

**Bookmark this page! 📌**

*Your quick reference for AI Travel Companion development*
