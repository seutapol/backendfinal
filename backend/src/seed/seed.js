require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Opportunity = require('../models/Opportunity');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/funding_aggregator';

const seedOpportunities = [
  {
    title: 'Ұлттық Ғылым Қорының Зерттеу Гранты',
    organization: 'Ұлттық Ғылым Қоры',
    deadline: new Date('2026-06-15'),
    amount: '$500,000',
    country: 'Америка Құрама Штаттары',
    eligibility: 'STEM салаларындағы PhD зерттеушілері',
    description: 'Ғылым, технология, инженерия және математика саласындағы инновациялық зерттеулерге қолдау.',
    type: 'grant',
    category: 'Зерттеу Гранттары',
    fieldOfStudy: 'STEM',
    website: 'https://nsf.gov',
    featured: true,
  },
  {
    title: 'Еуропалық Зерттеу Кеңесінің Жетілдірілген Гранты',
    organization: 'Еуропалық Зерттеу Кеңесі',
    deadline: new Date('2026-08-30'),
    amount: '€2,500,000',
    country: 'Еуропалық Одақ',
    eligibility: '10+ жыл тәжірибесі бар зерттеушілер',
    description: 'Өз салаларында жаңа бағыттарды ашатын жоғары тәуекелді жобаларды қолдайтын грант.',
    type: 'grant',
    category: 'Зерттеу Гранттары',
    fieldOfStudy: 'Барлық Салалар',
    website: 'https://erc.europa.eu',
    featured: true,
  },
  {
    title: 'Гейтс Қорының Жаһандық Денсаулық Гранты',
    organization: 'Билл және Мелинда Гейтс Қоры',
    deadline: new Date('2026-07-20'),
    amount: '$1,000,000',
    country: 'Жаһандық',
    eligibility: 'Денсаулық сақтау бағдарламаларымен айналысатын ұйымдар',
    description: 'Дамушы елдердегі жаһандық денсаулық сақтау мәселелерін шешудің инновациялық тәсілдеріне қаржыландыру.',
    type: 'grant',
    category: 'Зерттеу Гранттары',
    fieldOfStudy: 'Денсаулық Сақтау',
    website: 'https://gatesfoundation.org',
  },
  {
    title: 'Фулбрайт Шетелдік Студенттер Бағдарламасы',
    organization: 'АҚШ Мемлекеттік Департаменті',
    deadline: new Date('2026-05-31'),
    amount: 'Толық оқу ақысы + стипендия',
    country: 'Америка Құрама Штаттары',
    eligibility: 'Магистратура немесе PhD үшін халықаралық студенттер',
    description: 'Фулбрайт бағдарламасы халықаралық магистранттар мен докторанттарға АҚШ-та оқуға гранттар береді.',
    type: 'scholarship',
    category: 'Стипендиялар',
    fieldOfStudy: 'Барлық Салалар',
    degreeLevel: 'Магистратура, PhD',
    website: 'https://fulbright.org',
    featured: true,
  },
  {
    title: 'Родс Стипендиясы',
    organization: 'Rhodes Trust',
    deadline: new Date('2026-10-01'),
    amount: 'Толық қаржыландыру',
    country: 'Ұлыбритания',
    eligibility: 'Бүкіл әлемдегі үздік студенттер',
    description: 'Оксфорд университетінде оқуға мүмкіндік беретін толық қаржыландырылатын стипендия.',
    type: 'scholarship',
    category: 'Стипендиялар',
    fieldOfStudy: 'Барлық Салалар',
    degreeLevel: 'Магистратура, PhD',
    website: 'https://rhodeshouse.ox.ac.uk',
    featured: true,
  },
  {
    title: 'Chevening Стипендиялары',
    organization: 'Ұлыбритания Үкіметі',
    deadline: new Date('2026-11-02'),
    amount: 'Толық қаржыландыру',
    country: 'Ұлыбритания',
    eligibility: 'Магистратураға түсетін халықаралық студенттер',
    description: 'Ұлыбритания үкіметінің жаһандық стипендиялық бағдарламасы.',
    type: 'scholarship',
    category: 'Стипендиялар',
    fieldOfStudy: 'Барлық Салалар',
    degreeLevel: 'Магистратура',
    website: 'https://chevening.org',
  },
  {
    title: 'Жаһандық Инновация Челленджі',
    organization: 'TechVentures Inc.',
    deadline: new Date('2026-09-30'),
    amount: '$100,000',
    country: 'Жаһандық',
    eligibility: 'Бүкіл әлемдегі стартаптар мен кәсіпкерлер',
    description: 'Жаһандық мәселелерді шешетін инновациялық технологиялық стартаптарға арналған байқау.',
    type: 'competition',
    category: 'Байқаулар',
    fieldOfStudy: 'Технология',
    website: 'https://globalinnovation.com',
  },
  {
    title: 'Климат Шешімдері Сыйлығы',
    organization: 'Green Future Foundation',
    deadline: new Date('2026-06-01'),
    amount: '$250,000',
    country: 'Жаһандық',
    eligibility: 'Климат өзгерісі шешімдерімен айналысатын топтар',
    description: 'Климат өзгерісі мен тұрақтылықты қамтамасыз ететін инновациялық шешімдерге байқау.',
    type: 'competition',
    category: 'Байқаулар',
    fieldOfStudy: 'Экология',
    website: 'https://climatesolutions.org',
    featured: true,
  },
  {
    title: 'Hult Prize',
    organization: 'Hult International Business School',
    deadline: new Date('2026-11-30'),
    amount: '$1,000,000',
    country: 'Жаһандық',
    eligibility: 'Бүкіл әлемдегі университет студенттері',
    description: 'Әлеуметтік мәселелерді шешу үшін студент идеяларын жинайтын жыл сайынғы байқау.',
    type: 'competition',
    category: 'Байқаулар',
    fieldOfStudy: 'Әлеуметтік Кәсіпкерлік',
    website: 'https://hultprize.org',
  },
];

const seedUsers = [
  {
    name: 'Әкімші',
    email: 'admin@funding.kz',
    password: 'admin123',
    role: 'admin',
  },
  {
    name: 'Тест Пайдаланушы',
    email: 'user@funding.kz',
    password: 'user123',
    role: 'user',
  },
];

const seed = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ MongoDB қосылды');

    await User.deleteMany({});
    await Opportunity.deleteMany({});
    console.log('🗑️  Ескі деректер жойылды');

    const users = await User.create(seedUsers);
    const admin = users.find((u) => u.role === 'admin');

    const oppsWithCreator = seedOpportunities.map((o) => ({
      ...o,
      createdBy: admin._id,
    }));
    await Opportunity.create(oppsWithCreator);

    console.log(`✅ ${users.length} пайдаланушы жасалды`);
    console.log(`✅ ${oppsWithCreator.length} мүмкіндік жасалды`);
    console.log('\n📋 Кіру деректері:');
    console.log('  Әкімші:  admin@funding.kz  /  admin123');
    console.log('  Қолданушы: user@funding.kz   /  user123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed қатесі:', error.message);
    process.exit(1);
  }
};

seed();
