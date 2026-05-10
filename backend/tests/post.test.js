// tests/post.test.js
const request = require('supertest');
const app = require('../app');
const prisma = require('../config/db');

let token, userId;
const ts = Date.now();

beforeAll(async () => {
  const res = await request(app).post('/api/auth/register').send({
    email: `posttest${ts}@test.com`,
    username: `postuser${ts}`,
    password: 'pass123',
  });
  token = res.body.token;
  userId = res.body.user.id;
});

afterAll(async () => {
  await prisma.user.delete({ where: { id: userId } });
  await prisma.$disconnect();
});

describe('Posts API', () => {
  let postId;

  it('creates a post', async () => {
    const res = await request(app)
      .post('/api/posts')
      .set('Authorization', `Bearer ${token}`)
      .send({ content: 'Hello world!' });
    expect(res.status).toBe(201);
    expect(res.body.content).toBe('Hello world!');
    postId = res.body.id;
  });

  it('gets feed', async () => {
    const res = await request(app)
      .get('/api/posts/feed')
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('posts');
  });

  it('likes a post', async () => {
    const res = await request(app)
      .post(`/api/posts/${postId}/like`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body.isLiked).toBe(true);
  });

  it('unlikes a post', async () => {
    const res = await request(app)
      .delete(`/api/posts/${postId}/like`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(204);
  });

  it('adds a comment', async () => {
    const res = await request(app)
      .post(`/api/posts/${postId}/comments`)
      .set('Authorization', `Bearer ${token}`)
      .send({ content: 'Nice post!' });
    expect(res.status).toBe(201);
    expect(res.body.content).toBe('Nice post!');
  });

  it('deletes a post', async () => {
    const res = await request(app)
      .delete(`/api/posts/${postId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(204);
  });
});