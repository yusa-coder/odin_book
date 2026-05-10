// tests/user.test.js
const request = require('supertest');
const app = require('../app');
const prisma = require('../config/db');

let tokenA, tokenB, userAId, userBId;
const ts = Date.now();

beforeAll(async () => {
  const resA = await request(app).post('/api/auth/register').send({
    email: `usera${ts}@test.com`, username: `usera${ts}`, password: 'pass123',
  });
  tokenA = resA.body.token;
  userAId = resA.body.user.id;

  const resB = await request(app).post('/api/auth/register').send({
    email: `userb${ts}@test.com`, username: `userb${ts}`, password: 'pass123',
  });
  tokenB = resB.body.token;
  userBId = resB.body.user.id;
});

afterAll(async () => {
  await prisma.user.deleteMany({ where: { id: { in: [userAId, userBId] } } });
  await prisma.$disconnect();
});

describe('Users API', () => {
  it('gets all users', async () => {
    const res = await request(app)
      .get('/api/users')
      .set('Authorization', `Bearer ${tokenA}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('follows a user', async () => {
    const res = await request(app)
      .post(`/api/users/${userBId}/follow`)
      .set('Authorization', `Bearer ${tokenA}`);
    expect(res.status).toBe(201);
    expect(res.body.status).toBe('PENDING');
  });

  it('accepts follow', async () => {
    const res = await request(app)
      .put(`/api/users/${userAId}/follow/accept`)
      .set('Authorization', `Bearer ${tokenB}`);
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ACCEPTED');
  });

  it('unfollows a user', async () => {
    const res = await request(app)
      .delete(`/api/users/${userBId}/follow`)
      .set('Authorization', `Bearer ${tokenA}`);
    expect(res.status).toBe(204);
  });
});