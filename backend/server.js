// server.js
require('dotenv').config();
const app = require('./app');
const { logger } = require('./utils/logger');

const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';

app.listen(PORT, HOST, () => {
  logger.info(`🚀 Server running on http://localhost:${PORT}`);
  logger.info(`🌐 Network: http://192.168.100.24:${PORT}`);
});