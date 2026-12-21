require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
const { seedDatabase } = require('./seed');

const authRoutes = require('./routes/auth');
const bookingRoutes = require('./routes/bookings');
const catalogRoutes = require('./routes/catalog');
const amcRoutes = require('./routes/amc');
const dashboardRoutes = require('./routes/dashboard');
const reviewRoutes = require('./routes/reviews');

const app = express();

// Connect to database and seed if empty
connectDB().then(async () => {
  // Seed database if empty (important for in-memory MongoDB)
  await seedDatabase();
  
  app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true
  }));
  app.use(express.json());
  app.use(morgan('dev'));

  app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Life Water Solutions API is running' });
  });

  app.use('/api/auth', authRoutes);
  app.use('/api/bookings', bookingRoutes);
  app.use('/api/catalog', catalogRoutes);
  app.use('/api/amc-customers', amcRoutes);
app.use('/api/amc', amcRoutes);
  app.use('/api/dashboard', dashboardRoutes);
  app.use('/api/reviews', reviewRoutes);

  app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
  });

  app.use(errorHandler);

  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}).catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});