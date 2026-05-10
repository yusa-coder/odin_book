// middleware/errorHandler.js
const { logger } = require('../utils/logger');

const errorHandler = (err, req, res, next) => {
  const status = err.status || err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  if (status >= 500) {
    logger.error(`${req.method} ${req.path} → ${status}: ${message}`);
    logger.error(err.stack);
  }

  // Prisma unique constraint
  if (err.code === 'P2002') {
    return res.status(409).json({ message: 'Resource already exists' });
  }
  // Prisma not found
  if (err.code === 'P2025') {
    return res.status(404).json({ message: 'Resource not found' });
  }

  res.status(status).json({ message });
};

module.exports = { errorHandler };