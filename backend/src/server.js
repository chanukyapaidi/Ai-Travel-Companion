import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { connectDB } from './config/db.js';
import { requestLogger, corsMiddleware } from './middleware/common.js';
import { generalLimiter } from './middleware/rateLimiter.js';
import { errorMiddleware } from './utils/errorHandler.js';
import { logger } from './utils/logger.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const envPath = path.resolve(__dirname, '../.env');

dotenv.config({ path: envPath });

console.log(`Loading environment from: ${envPath}`);
console.log('Loaded environment variables:');
console.log('  NODE_ENV =', process.env.NODE_ENV || 'development');
console.log('  PORT =', process.env.PORT || '5000');
console.log('  MONGO_URI =', Boolean(process.env.MONGO_URI));
console.log('  JWT_SECRET =', Boolean(process.env.JWT_SECRET));

if (!process.env.JWT_SECRET || !process.env.MONGO_URI) {
  console.error(
    'ERROR: Missing required environment variables. Please add JWT_SECRET and MONGO_URI to backend/.env and restart the server.'
  );
  process.exit(1);
}

// Import routes
import indexRoutes from './routes/index.js';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/users.js';
import tripRoutes from './routes/trips.js';
import expenseRoutes from './routes/expenses.js';
import favoriteRoutes from './routes/favorites.js';
import chatbotRoutes from './routes/chatbot.js';
import aiRoutes from './routes/aiRoutes.js';
import weatherRoutes from './routes/weather.js';
import indiaRoutes from './routes/india.js';

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
const allowedOrigins = (process.env.CORS_ORIGIN || '*')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(helmet());
app.use(corsMiddleware);
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) {
        return callback(null, true);
      }

      if (allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error(`CORS origin denied: ${origin}`));
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(requestLogger);
app.use(generalLimiter);

// Routes
app.use('/api', indexRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/trips', tripRoutes);
app.use('/api/expenses', expenseRoutes);
app.use('/api/favorites', favoriteRoutes);
app.use('/api/chatbot', chatbotRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/weather', weatherRoutes);
app.use('/api', indiaRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.path,
  });
});

// Error handler middleware
app.use(errorMiddleware);

// Start server
const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';

app.listen(PORT, () => {
  logger.info(`Server is running on port ${PORT} in ${NODE_ENV} mode`);
  console.log(`✓ Server started at http://localhost:${PORT}`);
  console.log(`✓ Environment: ${NODE_ENV}`);
});

export default app;

