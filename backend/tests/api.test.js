const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../src/server');
const User = require('../src/models/User');
const Opportunity = require('../src/models/Opportunity');

// Тест дерекқоры
const MONGO_TEST_URI = 'mongodb://localhost:27017/funding_test';

let adminToken;
let userToken;
let opportunityId;

beforeAll(async () => {
  await mongoose.connect(MONGO_TEST_URI);
  await User.deleteMany({});
  await Opportunity.deleteMany({});
});

afterAll(async () => {
  await User.deleteMany({});
  await Opportunity.deleteMany({});
  await mongoose.connection.close();
});

// ─── Аутентификация тесттері ──────────────────────────────────────────────
describe('POST /api/auth/register', () => {
  it('жаңа пайдаланушыны тіркеуі керек', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Тест Қолданушы',
      email: 'test@funding.kz',
      password: 'test123',
    });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user.email).toBe('test@funding.kz');
    userToken = res.body.token;
  });

  it('қайталанатын email қабылдамауы керек', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Басқа',
      email: 'test@funding.kz',
      password: 'test123',
    });
    expect(res.statusCode).toBe(400);
  });

  it('жарамсыз email қабылдамауы керек', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Test',
      email: 'notemail',
      password: 'test123',
    });
    expect(res.statusCode).toBe(400);
  });
});

describe('POST /api/auth/login', () => {
  it('дұрыс деректермен кіруі керек', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: 'test@funding.kz',
      password: 'test123',
    });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('token');
  });

  it('қате құпиясөзді қабылдамауы керек', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: 'test@funding.kz',
      password: 'wrongpass',
    });
    expect(res.statusCode).toBe(401);
  });
});

describe('GET /api/auth/me', () => {
  it('токенсіз кіруге тыйым салуы керек', async () => {
    const res = await request(app).get('/api/auth/me');
    expect(res.statusCode).toBe(401);
  });

  it('авторизацияланған пайдаланушы деректерін қайтаруы керек', async () => {
    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${userToken}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.user).toHaveProperty('email');
  });
});

// ─── Мүмкіндіктер тесттері ────────────────────────────────────────────────
describe('GET /api/opportunities', () => {
  it('мүмкіндіктер тізімін қайтаруы керек', async () => {
    const res = await request(app).get('/api/opportunities');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('opportunities');
    expect(res.body).toHaveProperty('pagination');
  });

  it('пагинация жұмыс істеуі керек', async () => {
    const res = await request(app).get('/api/opportunities?page=1&limit=5');
    expect(res.statusCode).toBe(200);
    expect(res.body.pagination.limit).toBe(5);
  });
});

describe('POST /api/opportunities (admin)', () => {
  beforeAll(async () => {
    // Әкімші жасаймыз
    const admin = await User.create({
      name: 'Әкімші',
      email: 'admin@funding.kz',
      password: 'admin123',
      role: 'admin',
    });
    const loginRes = await request(app).post('/api/auth/login').send({
      email: 'admin@funding.kz',
      password: 'admin123',
    });
    adminToken = loginRes.body.token;
  });

  it('әкімші мүмкіндік жасай алуы керек', async () => {
    const res = await request(app)
      .post('/api/opportunities')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        title: 'Тест Гранты',
        organization: 'Тест Ұйым',
        deadline: '2027-01-01',
        amount: '$10,000',
        country: 'Қазақстан',
        eligibility: 'Барлық студенттер',
        description: 'Тест сипаттама',
        type: 'grant',
        category: 'Зерттеу Гранттары',
        fieldOfStudy: 'STEM',
        website: 'https://test.kz',
      });
    expect(res.statusCode).toBe(201);
    expect(res.body.opportunity.title).toBe('Тест Гранты');
    opportunityId = res.body.opportunity._id;
  });

  it('қарапайым пайдаланушы мүмкіндік жасай алмауы керек', async () => {
    const res = await request(app)
      .post('/api/opportunities')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ title: 'Рұқсатсыз' });
    expect(res.statusCode).toBe(403);
  });
});

describe('GET /api/opportunities/:id', () => {
  it('жеке мүмкіндікті қайтаруы керек', async () => {
    const res = await request(app).get(`/api/opportunities/${opportunityId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.opportunity._id).toBe(opportunityId);
  });

  it('жарамсыз id үшін 404 қайтаруы керек', async () => {
    const res = await request(app).get('/api/opportunities/000000000000000000000000');
    expect(res.statusCode).toBe(404);
  });
});

describe('Health check', () => {
  it('сервер жұмыс істеп тұруы керек', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('OK');
  });
});
