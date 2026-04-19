const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const { port, clientUrl, nodeEnv } = require('./config/env');
const routes = require('./routes/index');
const errorHandler = require('./middleware/errorHandler');
const logger = require('./middleware/logger');

const app = express();

// Security middleware
app.use(helmet());

// CORS
app.use(cors({
  origin: "*",
  credentials: true,
}));

// Request parsing 
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Compression
app.use(compression());

// HTTP logging
app.use(logger);

// Morgan dev logs
if (nodeEnv === 'development') {
  app.use(morgan('dev'));
}

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'LendSphere API is running',
    timestamp: new Date().toISOString(),
    environment: nodeEnv,
  });
});

// API routes
app.use('/api', routes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Global error handler
app.use(errorHandler);

app.listen(port, () => {
  console.log(`LendSphere server running on port ${port} [${nodeEnv}]`);
});

module.exports = app;
