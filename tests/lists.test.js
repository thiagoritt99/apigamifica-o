import request from 'supertest';
import app from '../app.js';

async function auth() {
  const r = await request(app).post('/auth/register').send({ name: 'Bob', email: 'bob@test.com', password: '123' });
  return r.body.token;
}

describe('Lists', () => {
  test('create and retrieve lists', async () => {
    const token = await auth();
    const c = await request(app).post('/lists').set('Authorization', `Bearer ${token}`).send({ name: 'Estudos' });
    expect(c.status).toBe(201);
    const listId = c.body.id;

    const g = await request(app).get('/lists').set('Authorization', `Bearer ${token}`);
    expect(g.status).toBe(200);
    expect(g.body.length).toBe(1);

    const gi = await request(app).get(`/lists/${listId}`).set('Authorization', `Bearer ${token}`);
    expect(gi.status).toBe(200);
    expect(gi.body.name).toBe('Estudos');
  });
});
