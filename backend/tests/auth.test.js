// tests/auth.test.js
const request = require('supertest');
const app = require('../app');
const prisma = require('../config/db');

afterAll(async () => {
  await prisma.$disconnect();
});

describe('POST /api/auth/register', () => {
  const ts = Date.now();
  const user = { email: `test${ts}@test.com`, username: `testuser${ts}`, password: 'password123' };

  afterAll(async () => {
    await prisma.user.deleteMany({ where: { email: user.email } });
  });

  it('registers a new user', async () => {
    const res = await request(app).post('/api/auth/register').send(user);
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user.email).toBe(user.email);
  });

  it('rejects duplicate email', async () => {
    const res = await request(app).post('/api/auth/register').send(user);
    expect(res.status).toBe(409);
  });

  it('rejects missing fields', async () => {
    const res = await request(app).post('/api/auth/register').send({ email: 'x@x.com' });
    expect(res.status).toBe(400);
  });
});

describe('POST /api/auth/login', () => {
  const ts = Date.now();
  const creds = { email: `login${ts}@test.com`, username: `loginuser${ts}`, password: 'pass123' };

  beforeAll(async () => {
    await request(app).post('/api/auth/register').send(creds);
  });

  afterAll(async () => {
    await prisma.user.deleteMany({ where: { email: creds.email } });
  });

  it('logs in with valid credentials', async () => {
    const res = await request(app).post('/api/auth/login').send({ email: creds.email, password: creds.password });
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('token');
  });

  it('rejects wrong password', async () => {
    const res = await request(app).post('/api/auth/login').send({ email: creds.email, password: 'wrong' });
    expect(res.status).toBe(401);
  });
});

describe('POST /api/auth/guest', () => {
  it('creates a guest session', async () => {
    const res = await request(app).post('/api/auth/guest');
    expect(res.status).toBe(201);
    expect(res.body.user.isGuest).toBe(true);
    // cleanup
    await prisma.user.delete({ where: { id: res.body.user.id } });
  });
});