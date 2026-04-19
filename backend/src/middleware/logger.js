const morgan = require('morgan');

// Custom token for request body summary
morgan.token('body', (req) => {
  if (req.method === 'POST' || req.method === 'PUT' || req.method === 'PATCH') {
    const body = { ...req.body };
    // Redact sensitive fields
    if (body.password) body.password = '[REDACTED]';
    if (body.token) body.token = '[REDACTED]';
    return JSON.stringify(body).substring(0, 200);
  }
  return '';
});

const logger = morgan(
  ':method :url :status :res[content-length] - :response-time ms',
  {
    skip: (req) => req.url === '/health',
  }
);

module.exports = logger;
