const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect, generateToken } = require('../middleware/auth');
const { registerRules, loginRules, validate } = require('../middleware/validators');
const logger = require('../config/logger');

/**
 * @route   POST /api/auth/register
 * @desc    Жаңа пайдаланушыны тіркеу
 * @access  Public
 */
router.post('/register', registerRules, validate, async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Бұл email бұрын тіркелген' });
    }

    const user = await User.create({ name, email, password });
    const token = generateToken(user._id);

    logger.info(`Жаңа пайдаланушы тіркелді: ${email}`);

    res.status(201).json({
      message: 'Тіркелу сәтті',
      token,
      user,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   POST /api/auth/login
 * @desc    Жүйеге кіру
 * @access  Public
 */
router.post('/login', loginRules, validate, async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');
    if (!user || !user.isActive) {
      return res.status(401).json({ message: 'Email немесе құпиясөз қате' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Email немесе құпиясөз қате' });
    }

    const token = generateToken(user._id);

    logger.info(`Пайдаланушы кірді: ${email}`);

    res.json({
      message: 'Кіру сәтті',
      token,
      user,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   GET /api/auth/me
 * @desc    Ағымдағы пайдаланушы ақпараты
 * @access  Private
 */
router.get('/me', protect, async (req, res) => {
  res.json({ user: req.user });
});

/**
 * @route   PUT /api/auth/me
 * @desc    Профильді жаңарту
 * @access  Private
 */
router.put('/me', protect, async (req, res, next) => {
  try {
    const { name } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name },
      { new: true, runValidators: true }
    );
    res.json({ message: 'Профиль жаңартылды', user });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
