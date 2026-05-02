const jwt = require('jsonwebtoken');
const User = require('../models/User');
const logger = require('../config/logger');

// Token тексеру middleware
const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer ')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ message: 'Кіру үшін авторизация қажет' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user || !req.user.isActive) {
      return res.status(401).json({ message: 'Пайдаланушы табылмады немесе белсенді емес' });
    }

    next();
  } catch (error) {
    logger.warn(`JWT тексеру қатесі: ${error.message}`);
    return res.status(401).json({ message: 'Token жарамсыз немесе мерзімі өткен' });
  }
};

// Тек әкімші үшін middleware
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  return res.status(403).json({ message: 'Тек әкімшіге рұқсат берілген' });
};

// JWT жасау көмекші функция
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

module.exports = { protect, adminOnly, generateToken };
