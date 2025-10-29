import request from 'supertest';
import app from '../app.js';

describe('Auth', () => {
  test('register and login', async () => {
    const r = await request(app).post('/auth/register').send({ name: 'Ana', email: 'ana@test.com', password: '123' });
    expect(r.status).toBe(201);
    expect(r.body.user).toHaveProperty('id');
    expect(r.body.user).toHaveProperty('totalPoints', 0);
    expect(r.body).toHaveProperty('token');

    const l = await request(app).post('/auth/login').send({ email: 'ana@test.com', password: '123' });
    expect(l.status).toBe(200);
    expect(l.body).toHaveProperty('token');
  });
});
