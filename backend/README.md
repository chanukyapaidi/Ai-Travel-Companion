# AI Travel Companion - Backend

Production-ready Node.js/Express backend for AI-powered travel planning application.

## Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: Express.js 4.18
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens) + bcrypt
- **AI**: OpenAI API (GPT-4)
- **APIs**: Google Maps, OpenWeather
- **Rate Limiting**: express-rate-limit
- **Security**: Helmet.js

## Features

- ✅ User authentication (Register/Login)
- ✅ JWT-based authorization
- ✅ Password hashing with bcrypt
- ✅ Trip management (CRUD)
- ✅ AI-powered itinerary generation
- ✅ Expense tracking with analytics
- ✅ Favorites management
- ✅ AI chatbot integration
- ✅ Rate limiting
- ✅ Input validation
- ✅ Comprehensive error handling

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── controllers/             # Business logic
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── tripController.js
│   │   ├── expenseController.js
│   │   ├── favoriteController.js
│   │   └── chatbotController.js
│   ├── middleware/
│   │   ├── auth.js              # JWT validation
│   │   ├── rateLimiter.js       # Rate limiting
│   │   └── common.js            # Common middleware
│   ├── models/                  # Mongoose schemas
│   │   ├── User.js
│   │   ├── Trip.js
│   │   ├── Expense.js
│   │   ├── Favorite.js
│   │   └── Destination.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── trips.js
│   │   ├── expenses.js
│   │   ├── favorites.js
│   │   ├── chatbot.js
│   │   └── index.js
│   ├── services/                # External integrations
│   │   ├── aiService.js         # OpenAI integration
│   │   ├── weatherService.js    # Weather API
│   │   └── mapsService.js       # Google Maps
│   ├── utils/
│   │   ├── errorHandler.js
│   │   ├── validators.js
│   │   ├── jwt.js
│   │   └── logger.js
│   └── server.js                # Main entry point
├── package.json
├── .env.example
└── README.md
```

## Installation

1. **Clone and navigate to backend**
```bash
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
cp .env.example .env
```

Edit `.env` and add:
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT signing
- `OPENAI_API_KEY`: OpenAI API key
- `GOOGLE_MAPS_API_KEY`: Google Maps API key
- `WEATHER_API_KEY`: OpenWeather API key
- `CORS_ORIGIN`: Frontend URL

4. **Start development server**
```bash
npm run dev
```

Server will run on `http://localhost:5000`

## Environment Variables

```env
# Server
NODE_ENV=production
PORT=5000

# Database
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/db

# JWT
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d

# OpenAI
OPENAI_API_KEY=sk-xxx
OPENAI_MODEL=gpt-4

# Google Maps
GOOGLE_MAPS_API_KEY=xxx

# Weather
WEATHER_API_KEY=xxx

# CORS
CORS_ORIGIN=https://yourdomain.com

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/change-password` - Change password

### Trips
- `GET /api/trips` - Get user trips
- `POST /api/trips` - Create trip
- `GET /api/trips/:tripId` - Get trip details
- `PUT /api/trips/:tripId` - Update trip
- `DELETE /api/trips/:tripId` - Delete trip
- `POST /api/trips/:tripId/generate-itinerary` - Generate AI itinerary
- `GET /api/trips/:tripId/dashboard` - Get trip dashboard
- `PATCH /api/trips/:tripId/share` - Toggle trip sharing

### Expenses
- `POST /api/expenses/:tripId/add` - Add expense
- `GET /api/expenses/:tripId` - Get trip expenses
- `PUT /api/expenses/:expenseId` - Update expense
- `DELETE /api/expenses/:expenseId` - Delete expense
- `GET /api/expenses/:tripId/analytics` - Get expense analytics

### Favorites
- `POST /api/favorites` - Add favorite
- `GET /api/favorites` - Get favorites
- `GET /api/favorites/destination/:destination` - Get destination favorites
- `PUT /api/favorites/:favoriteId` - Update favorite
- `DELETE /api/favorites/:favoriteId` - Remove favorite

### Chatbot
- `POST /api/chatbot/chat` - Chat with AI
- `GET /api/chatbot/destination-tips/:destination` - Get destination tips
- `POST /api/chatbot/packing-list` - Generate packing list
- `POST /api/chatbot/visa-advice` - Get visa advice

## Database Models

### User
- name, email, password (hashed)
- profileImage, bio
- travelPreferences
- isVerified
- timestamps

### Trip
- userId, title, destination
- startDate, endDate, days
- budget (total, spent, currency)
- travelStyle, interests
- itinerary array
- accommodations, restaurants, attractions
- transportation, tips, visaRequirements
- status, isPublic, aiGenerated
- timestamps

### Expense
- tripId, userId
- title, amount, category
- date, paymentMethod
- description, tags, notes
- sharedWith array
- timestamps

### Favorite
- userId, destination, type
- name, address, rating
- imageUrl, bookingUrl
- visited, visitedDate
- timestamps

### Destination
- name, country, description
- coordinates (latitude, longitude)
- imageUrls, currency, language
- bestTimeToVisit, weather
- budget breakdown
- attractions, cuisine
- rating, reviews
- trending, difficulty
- tags

## Deployment

### Render.com
1. Push code to GitHub
2. Connect GitHub repo to Render
3. Set environment variables in Render dashboard
4. Deploy

### MongoDB Atlas
1. Create cluster at mongodb.com
2. Set IP whitelist
3. Get connection string
4. Add to `.env`

### Environment Setup for Production
```env
NODE_ENV=production
OPENAI_MODEL=gpt-4
```

## Error Handling

- Centralized error middleware
- Consistent error response format
- Proper HTTP status codes
- Input validation on all endpoints
- Database error handling

## Security

- Password hashing with bcryptjs
- JWT token validation
- Rate limiting
- CORS enabled
- Helmet.js for HTTP headers
- Input sanitization

## Testing

Run tests:
```bash
npm test
```

## Monitoring

Logs are output to console. For production, integrate with:
- Winston
- Morgan
- Sentry

## Performance

- Database indexing on frequently queried fields
- Pagination support
- Connection pooling
- Response compression (via Helmet)

## Future Enhancements

- WebSocket for real-time notifications
- File upload for receipts
- Email notifications
- Social sharing
- Advanced analytics
- Machine learning recommendations

## License

MIT

## Support

For issues and questions, please create an issue on GitHub.
