const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const passport = require('passport');
const { errorHandler } = require('./middleware/errorHandler');
const routes = require('./routes/index');
require('./config/passport');

const app = express();

app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://192.168.100.24:5173',
  ],
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(morgan('dev'));
app.use(passport.initialize());

app.use('/api', routes);

app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
app.use(errorHandler);

module.exports = app;