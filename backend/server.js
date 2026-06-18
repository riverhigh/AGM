// Deployment Instructions for Free Hosting:
// 
// Railway (Recommended):
// 1. Create a free Railway account (railway.app)
// 2. Click "New Project" -> "Provision PostgreSQL"
// 3. Click "New" -> "GitHub Repo" and select your AGM repo
// 4. In the Railway dashboard for your AGM service, go to Variables
// 5. Add DATABASE_URL (Railway will suggest linking it to your PG service)
// 6. Add JWT_SECRET, PORT, FRONTEND_URL
//
// Render (Alternative):
// 1. Create a free Render account (render.com)
// 2. Create a new PostgreSQL instance
// 3. Create a new Web Service linked to your repo
// 4. Set Environment to Node
// 5. Build Command: npm install
// 6. Start Command: npm start
// 7. Add Environment Variables (DATABASE_URL from your PG instance, etc.)

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

const errorHandler = require('./middleware/errorHandler');

const authRoutes = require('./routes/auth');
const artisanRoutes = require('./routes/artisans');
const bookingRoutes = require('./routes/bookings');
const reviewRoutes = require('./routes/reviews');
const userRoutes = require('./routes/users');

const app = express();

// Middleware
app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
app.use(morgan(process.env.NODE_ENV === 'development' ? 'dev' : 'combined'));
app.use(express.json());

// Rate Limiting
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 mins
  max: 100, // Limit each IP to 100 reqs
  message: 'Too many auth requests from this IP, please try again later.'
});
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 500,
  message: 'Too many requests from this IP, please try again later.'
});

// Routes
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/artisans', apiLimiter, artisanRoutes);
app.use('/api/bookings', apiLimiter, bookingRoutes);
app.use('/api/reviews', apiLimiter, reviewRoutes);
app.use('/api/users', apiLimiter, userRoutes);

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// 404 Handler
app.use((req, res, next) => {
  res.status(404).json({ message: 'Route not found' });
});

// Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
