# AI Travel Companion

A full-stack, production-ready AI-powered travel planning application built with modern web technologies.

## 🌟 Overview

AI Travel Companion leverages artificial intelligence to help users plan perfect trips. It generates personalized itineraries, provides travel recommendations, tracks expenses, and offers an interactive AI chatbot for travel guidance.

### Key Features

1. **Smart Trip Planning**
   - AI-powered itinerary generation
   - Day-by-day activity planning
   - Budget optimization
   - Interest-based recommendations

2. **Intelligent Chatbot**
   - Real-time travel advice
   - Visa requirements guidance
   - Packing list generation
   - Destination tips

3. **Trip Management**
   - Create and manage multiple trips
   - Customize itineraries
   - Share trips with friends
   - Track trip status

4. **Expense Tracking**
   - Add and categorize expenses
   - Real-time budget monitoring
   - Expense analytics and charts
   - Multi-user expense sharing

5. **Destination Exploration**
   - Browse trending destinations
   - Detailed destination information
   - Weather forecasts
   - User reviews and ratings

6. **Favorites System**
   - Save favorite accommodations
   - Bookmark restaurants
   - Mark attractions to visit
   - Organize by destination

7. **Map Integration**
   - Location-based search
   - Nearby attractions, hotels, restaurants
   - Route planning
   - Geolocation support

## 🏗️ Architecture

```
AI Travel Companion
├── Frontend (React + TypeScript)
│   ├── Landing & Auth pages
│   ├── Dashboard & Trip management
│   ├── AI Chat interface
│   ├── Expense tracking UI
│   └── Destination explorer
│
├── Backend (Node.js + Express)
│   ├── RESTful API
│   ├── Authentication (JWT)
│   ├── Database models
│   ├── Business logic
│   └── AI integrations
│
└── Database (MongoDB)
    ├── Users
    ├── Trips
    ├── Expenses
    ├── Favorites
    └── Destinations
```

## 📋 Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool & dev server
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Router v6** - Navigation
- **Zustand** - State management
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **Recharts** - Data visualization

### Backend
- **Node.js 18+** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **OpenAI API** - AI features
- **Google Maps API** - Location services
- **OpenWeather API** - Weather data
- **express-rate-limit** - Rate limiting
- **Helmet** - Security headers

### Deployment
- **Frontend**: Vercel
- **Backend**: Render
- **Database**: MongoDB Atlas

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account
- OpenAI API key
- Google Maps API key
- OpenWeather API key

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/ai-travel-companion.git
cd ai-travel-companion
```

2. **Backend Setup**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your API keys
npm run dev
```

3. **Frontend Setup**
```bash
cd frontend
npm install
cp .env.example .env.local
# Edit .env.local with API URL
npm run dev
```

4. **Access the application**
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## 📁 Project Structure

```
ai-travel-companion/
├── backend/
│   ├── src/
│   │   ├── config/          # Configuration files
│   │   ├── controllers/     # Route handlers
│   │   ├── middleware/      # Express middleware
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic & integrations
│   │   ├── utils/           # Helper functions
│   │   └── server.js        # Entry point
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── hooks/           # Custom hooks
│   │   ├── context/         # State management
│   │   ├── services/        # API calls
│   │   ├── types/           # TypeScript types
│   │   ├── utils/           # Utilities
│   │   ├── styles/          # Global styles
│   │   ├── App.tsx          # Main app component
│   │   └── main.tsx         # Entry point
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   ├── .env.example
│   └── README.md
│
├── .gitignore
└── README.md (this file)
```

## 🔧 Environment Variables

### Backend (.env)
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/ai-travel-companion
JWT_SECRET=your_super_secret_key
JWT_EXPIRE=7d
OPENAI_API_KEY=sk-xxxxxxx
OPENAI_MODEL=gpt-4
GOOGLE_MAPS_API_KEY=xxxxxxx
WEATHER_API_KEY=xxxxxxx
CORS_ORIGIN=https://yourdomain.com
```

### Frontend (.env.local)
```env
VITE_API_URL=http://localhost:5000
VITE_APP_NAME=AI Travel Companion
```

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/change-password` - Change password

### Trip Management
- `GET /api/trips` - Get user trips
- `POST /api/trips` - Create trip
- `GET /api/trips/:tripId` - Get trip details
- `PUT /api/trips/:tripId` - Update trip
- `DELETE /api/trips/:tripId` - Delete trip
- `POST /api/trips/:tripId/generate-itinerary` - Generate AI itinerary

### Expenses
- `POST /api/expenses/:tripId/add` - Add expense
- `GET /api/expenses/:tripId` - Get trip expenses
- `PUT /api/expenses/:expenseId` - Update expense
- `DELETE /api/expenses/:expenseId` - Delete expense

### Chatbot & AI
- `POST /api/chatbot/chat` - Chat with AI
- `GET /api/chatbot/destination-tips/:destination` - Get destination tips
- `POST /api/chatbot/packing-list` - Generate packing list
- `POST /api/chatbot/visa-advice` - Get visa advice

## 🎯 Database Schema

### User Collection
- Authentication credentials
- Profile information
- Travel preferences
- Verification status

### Trip Collection
- Trip details and timeline
- Budget information
- Itinerary items
- Accommodations and restaurants
- Attractions and activities
- Transportation details
- Travel tips and packing lists

### Expense Collection
- Trip association
- Amount and category
- Payment method
- Receipt information
- Shared expense tracking

### Favorite Collection
- Saved destinations
- Bookmarked accommodations
- Favorite restaurants
- Attraction wishlist

### Destination Collection
- Location information
- Weather and climate
- Budget breakdown
- User ratings and reviews
- Trending status

## 🔐 Security Features

- Password hashing with bcryptjs
- JWT token validation
- Rate limiting
- CORS protection
- Helmet.js security headers
- Input validation and sanitization
- SQL/NoSQL injection prevention
- XSS protection

## 📊 Performance

- Database indexing on key fields
- Pagination support
- Response caching (future)
- Image optimization
- Code splitting and lazy loading
- Minification and compression

## 🧪 Testing

```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test
```

## 📦 Deployment

### Backend (Render)
1. Push code to GitHub
2. Connect Render with GitHub
3. Set environment variables
4. Deploy with `npm start`

### Frontend (Vercel)
1. Connect Vercel with GitHub
2. Set environment variables
3. Deploy with `npm run build`

### Database (MongoDB Atlas)
1. Create M0 (free) or higher tier cluster
2. Set network access
3. Create database user
4. Get connection string

## 🚦 Status

- ✅ Backend API complete
- ✅ Frontend scaffold complete
- ⏳ UI component implementation in progress
- ⏳ Advanced features (PWA, offline mode)
- ⏳ Payment integration
- ⏳ Social features

## 🐛 Known Issues

- Map integration needs finalization
- Some pages are placeholders
- Mobile responsiveness improvements needed
- Advanced analytics pending

## 📝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit (`git commit -m 'Add amazing feature'`)
5. Push to branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- OpenAI for GPT-4 API
- Google Maps API
- MongoDB for database
- Vercel and Render for hosting
- All open-source libraries and contributors

## 📞 Support

For support, email support@travelai.com or open an issue on GitHub.

## 🗺️ Roadmap

- [ ] PWA with offline support
- [ ] Real-time collaboration features
- [ ] Advanced analytics dashboard
- [ ] Payment integration (Stripe)
- [ ] Social sharing and groups
- [ ] Multi-language support
- [ ] Mobile native apps
- [ ] AR features for destinations
- [ ] ML-based personalization
- [ ] Email notifications

---

Made with ❤️ for travelers by AI Travel Companion Team
