import request from 'supertest';
import app from '../app.js';

async function createUserAndList() {
  const r = await request(app).post('/auth/register').send({ name: 'Carla', email: 'carla@test.com', password: '123' });
  const token = r.body.token;
  const l = await request(app).post('/lists').set('Authorization', `Bearer ${token}`).send({ name: 'Casa' });
  return { token, listId: l.body.id };
}

describe('Tasks & Gamification', () => {
  test('create, complete task and sum points once', async () => {
    const { token, listId } = await createUserAndList();

    const ct = await request(app).post('/tasks').set('Authorization', `Bearer ${token}`).send({
      title: 'Lavar louça', listId, points: 10
    });
    expect(ct.status).toBe(201);
    const taskId = ct.body.id;

    // conclude task
    const up = await request(app).put(`/tasks/${taskId}`).set('Authorization', `Bearer ${token}`).send({ status: 'concluida' });
    expect(up.status).toBe(200);
    expect(up.body.status).toBe('concluida');

    // user points should be 10
    const me = await request(app).get('/users/me').set('Authorization', `Bearer ${token}`);
    expect(me.body.totalPoints).toBe(10);

    // change back to andamento, then conclude again -> points should NOT increase
    await request(app).put(`/tasks/${taskId}`).set('Authorization', `Bearer ${token}`).send({ status: 'andamento' });
    await request(app).put(`/tasks/${taskId}`).set('Authorization', `Bearer ${token}`).send({ status: 'concluida' });
    const me2 = await request(app).get('/users/me').set('Authorization', `Bearer ${token}`);
    expect(me2.body.totalPoints).toBe(10);
  });

  test('list tasks sorted by status', async () => {
    const { token, listId } = await createUserAndList();
    await request(app).post('/tasks').set('Authorization', `Bearer ${token}`).send({ title: 'A', listId, status: 'concluida' });
    await request(app).post('/tasks').set('Authorization', `Bearer ${token}`).send({ title: 'B', listId, status: 'pendente' });
    await request(app).post('/tasks').set('Authorization', `Bearer ${token}`).send({ title: 'C', listId, status: 'andamento' });

    const g = await request(app).get(`/lists/${listId}/tasks`).set('Authorization', `Bearer ${token}`);
    expect(g.status).toBe(200);
    const titles = g.body.map(t => t.title);
    expect(titles).toEqual(['B','C','A']); // pendente, andamento, concluida
  });
});
