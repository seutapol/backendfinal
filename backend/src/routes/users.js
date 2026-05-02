const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Opportunity = require('../models/Opportunity');
const { protect, adminOnly } = require('../middleware/auth');

/**
 * @route   GET /api/users
 * @desc    Барлық пайдаланушыларды алу (тек әкімші)
 * @access  Private/Admin
 */
router.get('/', protect, adminOnly, async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const [users, total] = await Promise.all([
      User.find().sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).lean(),
      User.countDocuments(),
    ]);

    res.json({
      users,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   GET /api/users/saved
 * @desc    Сақталған мүмкіндіктерді алу
 * @access  Private
 */
router.get('/saved', protect, async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate('savedOpportunities');
    res.json({ savedOpportunities: user.savedOpportunities });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   PUT /api/users/:id/role
 * @desc    Пайдаланушы рөлін өзгерту (тек әкімші)
 * @access  Private/Admin
 */
router.put('/:id/role', protect, adminOnly, async (req, res, next) => {
  try {
    const { role } = req.body;
    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ message: 'Рөл: user немесе admin болуы керек' });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    );

    if (!user) return res.status(404).json({ message: 'Пайдаланушы табылмады' });

    res.json({ message: 'Рөл өзгертілді', user });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   DELETE /api/users/:id
 * @desc    Пайдаланушыны деактивтеу (тек әкімші)
 * @access  Private/Admin
 */
router.delete('/:id', protect, adminOnly, async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!user) return res.status(404).json({ message: 'Пайдаланушы табылмады' });

    res.json({ message: 'Пайдаланушы деактивтелді' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
