require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

const connectDB = require('./config/db');
const logger = require('./config/logger');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const authRoutes = require('./routes/auth');
const opportunityRoutes = require('./routes/opportunities');
const userRoutes = require('./routes/users');

const app = express();

// ─── Дерекқорға қосылу ────────────────────────────────────────────────────
connectDB();

// ─── Security middleware ──────────────────────────────────────────────────
app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  })
);

// Rate limiting — DDoS/brute-force қорғау
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 минут
  max: 100,
  message: { message: 'Тым көп сұраныс, 15 минуттан кейін қайталаңыз' },
});
app.use('/api/', limiter);

// Auth үшін қатаңырақ лимит
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { message: 'Тым көп кіру әрекеті, 15 минуттан кейін қайталаңыз' },
});
app.use('/api/auth/login', authLimiter);
app.use('/api/auth/register', authLimiter);

// ─── Body parsing ─────────────────────────────────────────────────────────
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// ─── HTTP логирование ─────────────────────────────────────────────────────
app.use(
  morgan('combined', {
    stream: { write: (msg) => logger.http(msg.trim()) },
  })
);

// ─── API маршруттары ──────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/opportunities', opportunityRoutes);
app.use('/api/users', userRoutes);

// ─── Health check ─────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// ─── Қате өңдеуші ─────────────────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ─── Сервер іске қосу ─────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  logger.info(`🚀 Сервер іске қосылды: http://localhost:${PORT}`);
  logger.info(`📚 Орта: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;
