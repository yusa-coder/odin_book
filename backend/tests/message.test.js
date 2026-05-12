const request = require('supertest');
const app = require('../app');
const prisma = require('../config/db');

let tokenA, tokenB, userAId, userBId, convId;
const ts = Date.now();

beforeAll(async () => {
  const resA = await request(app).post('/api/auth/register').send({
    email: `msga${ts}@test.com`,
    username: `msga${ts}`,
    password: 'pass123',
  });
  tokenA = resA.body.token;
  userAId = resA.body.user.id;

  const resB = await request(app).post('/api/auth/register').send({
    email: `msgb${ts}@test.com`,
    username: `msgb${ts}`,
    password: 'pass123',
  });
  tokenB = resB.body.token;
  userBId = resB.body.user.id;
});

afterAll(async () => {
  await prisma.user.deleteMany({
    where: { id: { in: [userAId, userBId] } },
  });
  await prisma.$disconnect();
});

describe('Conversations API', () => {
  it('opens a conversation', async () => {
    const res = await request(app)
      .post(`/api/conversations/open/${userBId}`)
      .set('Authorization', `Bearer ${tokenA}`);
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('id');
    convId = res.body.id;
  });

  it('returns same conversation on second open', async () => {
    const res = await request(app)
      .post(`/api/conversations/open/${userBId}`)
      .set('Authorization', `Bearer ${tokenA}`);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(convId);
  });

  it('gets conversations list', async () => {
    const res = await request(app)
      .get('/api/conversations')
      .set('Authorization', `Bearer ${tokenA}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });
});

describe('Messages API', () => {
  let msgId;

  it('sends a text message', async () => {
    const res = await request(app)
      .post(`/api/conversations/${convId}/messages`)
      .set('Authorization', `Bearer ${tokenA}`)
      .send({ content: 'Hello!' });
    expect(res.status).toBe(201);
    expect(res.body.content).toBe('Hello!');
    msgId = res.body.id;
  });

  it('gets messages in conversation', async () => {
    const res = await request(app)
      .get(`/api/conversations/${convId}/messages`)
      .set('Authorization', `Bearer ${tokenA}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('other user can also get messages', async () => {
    const res = await request(app)
      .get(`/api/conversations/${convId}/messages`)
      .set('Authorization', `Bearer ${tokenB}`);
    expect(res.status).toBe(200);
  });

  it('rejects empty message', async () => {
    const res = await request(app)
      .post(`/api/conversations/${convId}/messages`)
      .set('Authorization', `Bearer ${tokenA}`)
      .send({ content: '' });
    expect(res.status).toBe(400);
  });

  it('deletes own message', async () => {
    const res = await request(app)
      .delete(`/api/conversations/${convId}/messages/${msgId}`)
      .set('Authorization', `Bearer ${tokenA}`);
    expect(res.status).toBe(204);
  });

  it('cannot delete other user message', async () => {
    // send a message as A
    const send = await request(app)
      .post(`/api/conversations/${convId}/messages`)
      .set('Authorization', `Bearer ${tokenA}`)
      .send({ content: 'hi again' });
    const id = send.body.id;

    // try to delete as B
    const res = await request(app)
      .delete(`/api/conversations/${convId}/messages/${id}`)
      .set('Authorization', `Bearer ${tokenB}`);
    expect(res.status).toBe(403);
  });

  it('clears all messages', async () => {
    const res = await request(app)
      .delete(`/api/conversations/${convId}/messages`)
      .set('Authorization', `Bearer ${tokenA}`);
    expect(res.status).toBe(204);

    const msgs = await request(app)
      .get(`/api/conversations/${convId}/messages`)
      .set('Authorization', `Bearer ${tokenA}`);
    expect(msgs.body.length).toBe(0);
  });

  it('deletes entire conversation', async () => {
    const res = await request(app)
      .delete(`/api/conversations/${convId}`)
      .set('Authorization', `Bearer ${tokenA}`);
    expect(res.status).toBe(204);
  });
});