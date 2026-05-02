const { body, param, query, validationResult } = require('express-validator');

// Валидация нәтижелерін тексеру
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: 'Валидация қатесі',
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  next();
};

// Тіркелу валидациясы
const registerRules = [
  body('name')
    .trim()
    .notEmpty().withMessage('Аты-жөні міндетті')
    .isLength({ min: 2, max: 100 }).withMessage('Аты-жөні 2–100 символ арасында болуы керек'),
  body('email')
    .trim()
    .notEmpty().withMessage('Email міндетті')
    .isEmail().withMessage('Email форматы дұрыс емес')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('Құпиясөз міндетті')
    .isLength({ min: 6 }).withMessage('Құпиясөз кемінде 6 символ болуы керек'),
];

// Кіру валидациясы
const loginRules = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email міндетті')
    .isEmail().withMessage('Email форматы дұрыс емес')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('Құпиясөз міндетті'),
];

// Мүмкіндік жасау/жаңарту валидациясы
const opportunityRules = [
  body('title')
    .trim()
    .notEmpty().withMessage('Тақырып міндетті')
    .isLength({ max: 200 }).withMessage('Тақырып 200 символдан аспауы керек'),
  body('organization')
    .trim()
    .notEmpty().withMessage('Ұйым атауы міндетті'),
  body('deadline')
    .notEmpty().withMessage('Дедлайн міндетті')
    .isISO8601().withMessage('Дедлайн форматы дұрыс емес (YYYY-MM-DD)'),
  body('amount')
    .trim()
    .notEmpty().withMessage('Сома міндетті'),
  body('country')
    .trim()
    .notEmpty().withMessage('Ел міндетті'),
  body('eligibility')
    .trim()
    .notEmpty().withMessage('Талаптар міндетті'),
  body('description')
    .trim()
    .notEmpty().withMessage('Сипаттама міндетті')
    .isLength({ max: 5000 }).withMessage('Сипаттама 5000 символдан аспауы керек'),
  body('type')
    .notEmpty().withMessage('Түрі міндетті')
    .isIn(['grant', 'scholarship', 'competition']).withMessage('Түрі: grant, scholarship немесе competition болуы керек'),
  body('category')
    .trim()
    .notEmpty().withMessage('Санат міндетті'),
  body('fieldOfStudy')
    .trim()
    .notEmpty().withMessage('Оқу саласы міндетті'),
  body('website')
    .trim()
    .notEmpty().withMessage('Веб-сайт сілтемесі міндетті')
    .isURL().withMessage('Сілтеме форматы дұрыс емес'),
];

module.exports = {
  validate,
  registerRules,
  loginRules,
  opportunityRules,
};
