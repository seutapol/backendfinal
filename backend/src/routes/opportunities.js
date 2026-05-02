const express = require('express');
const router = express.Router();
const Opportunity = require('../models/Opportunity');
const { protect, adminOnly } = require('../middleware/auth');
const { opportunityRules, validate } = require('../middleware/validators');
const logger = require('../config/logger');

/**
 * @route   GET /api/opportunities
 * @desc    Барлық мүмкіндіктерді алу (іздеу, сүзгілеу, пагинация)
 * @access  Public
 */
router.get('/', async (req, res, next) => {
  try {
    const {
      search,
      type,
      country,
      fieldOfStudy,
      degreeLevel,
      featured,
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      order = 'desc',
    } = req.query;

    const filter = { isActive: true };

    // Мәтіндік іздеу
    if (search) {
      filter.$text = { $search: search };
    }

    // Сүзгілер
    if (type) filter.type = type;
    if (country) filter.country = country;
    if (fieldOfStudy) filter.fieldOfStudy = fieldOfStudy;
    if (degreeLevel) filter.degreeLevel = { $regex: degreeLevel, $options: 'i' };
    if (featured === 'true') filter.featured = true;

    // Дедлайн — тек өтпеген мүмкіндіктер
    filter.deadline = { $gte: new Date() };

    const skip = (Number(page) - 1) * Number(limit);
    const sortOrder = order === 'asc' ? 1 : -1;

    const [opportunities, total] = await Promise.all([
      Opportunity.find(filter)
        .sort({ [sortBy]: sortOrder })
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      Opportunity.countDocuments(filter),
    ]);

    res.json({
      opportunities,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / Number(limit)),
        limit: Number(limit),
      },
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   GET /api/opportunities/:id
 * @desc    Жеке мүмкіндікті алу
 * @access  Public
 */
router.get('/:id', async (req, res, next) => {
  try {
    const opportunity = await Opportunity.findById(req.params.id).lean();
    if (!opportunity) {
      return res.status(404).json({ message: 'Мүмкіндік табылмады' });
    }
    res.json({ opportunity });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   POST /api/opportunities
 * @desc    Жаңа мүмкіндік жасау (тек әкімші)
 * @access  Private/Admin
 */
router.post('/', protect, adminOnly, opportunityRules, validate, async (req, res, next) => {
  try {
    const opportunity = await Opportunity.create({
      ...req.body,
      createdBy: req.user._id,
    });

    logger.info(`Жаңа мүмкіндік жасалды: ${opportunity.title}`);
    res.status(201).json({ message: 'Мүмкіндік жасалды', opportunity });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   PUT /api/opportunities/:id
 * @desc    Мүмкіндікті жаңарту (тек әкімші)
 * @access  Private/Admin
 */
router.put('/:id', protect, adminOnly, async (req, res, next) => {
  try {
    const opportunity = await Opportunity.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!opportunity) {
      return res.status(404).json({ message: 'Мүмкіндік табылмады' });
    }

    logger.info(`Мүмкіндік жаңартылды: ${opportunity.title}`);
    res.json({ message: 'Мүмкіндік жаңартылды', opportunity });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   DELETE /api/opportunities/:id
 * @desc    Мүмкіндікті жою (тек әкімші)
 * @access  Private/Admin
 */
router.delete('/:id', protect, adminOnly, async (req, res, next) => {
  try {
    const opportunity = await Opportunity.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!opportunity) {
      return res.status(404).json({ message: 'Мүмкіндік табылмады' });
    }

    logger.info(`Мүмкіндік жойылды: ${opportunity.title}`);
    res.json({ message: 'Мүмкіндік жойылды' });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   POST /api/opportunities/:id/save
 * @desc    Мүмкіндікті сақтау/алып тастау
 * @access  Private
 */
router.post('/:id/save', protect, async (req, res, next) => {
  try {
    const user = req.user;
    const oppId = req.params.id;

    const isSaved = user.savedOpportunities.includes(oppId);

    if (isSaved) {
      user.savedOpportunities.pull(oppId);
    } else {
      user.savedOpportunities.push(oppId);
    }

    await user.save();

    res.json({
      message: isSaved ? 'Тізімнен алынды' : 'Тізімге сақталды',
      saved: !isSaved,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
