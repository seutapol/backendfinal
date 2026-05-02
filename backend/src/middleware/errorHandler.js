const logger = require('../config/logger');

// 404 — табылмаған маршруттар
const notFound = (req, res, next) => {
  const error = new Error(`Маршрут табылмады: ${req.originalUrl}`);
  res.status(404);
  next(error);
};

// Жалпы қате өңдеуші
const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message;

  // Mongoose: дұрыс емес ObjectId
  if (err.name === 'CastError' && err.kind === 'ObjectId') {
    statusCode = 404;
    message = 'Жазба табылмады';
  }

  // Mongoose: қайталанатын өріс (unique constraint)
  if (err.code === 11000) {
    statusCode = 400;
    const field = Object.keys(err.keyValue)[0];
    message = `${field} өрісі бұрын тіркелген`;
  }

  // Mongoose: валидация қатесі
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join('. ');
  }

  // JWT қателері
  if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Token жарамсыз';
  }
  if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Token мерзімі өткен';
  }

  logger.error(`${statusCode} — ${message} | ${req.method} ${req.originalUrl}`);

  res.status(statusCode).json({
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = { notFound, errorHandler };
