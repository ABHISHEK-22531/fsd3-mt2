const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const itemRoutes = require('./routes/item.routes');
const dashboardRoutes = require('./routes/dashboard.routes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// CORS configuration: allow configured frontend origins or all in local/evaluation mode
const allowedOrigins = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.split(',').map((origin) => origin.trim().replace(/\/+$/, ''))
  : null;

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || !allowedOrigins || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} is not allowed by CORS`));
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json());

// Root and health check routes
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Campus Lost and Found Portal API is running',
    endpoints: {
      items: '/api/items',
      dashboard: '/api/dashboard',
      health: '/api/health',
    },
  });
});

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// REST API Routes
app.use('/api/items', itemRoutes);
app.use('/api/dashboard', dashboardRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Server Error:', err.message);
  const statusCode = err.statusCode || (err.message && err.message.includes('CORS') ? 403 : 500);
  res.status(statusCode).json({
    message: err.message || 'Internal Server Error',
  });
});

// Start server after MongoDB connection
const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();
