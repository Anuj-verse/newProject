const request = require('supertest');
const app = require('./app');

describe('Backend API', () => {
  it('GET /api/message - should return backend message', async () => {
    const res = await request(app).get('/api/message');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('message', 'Hello from the Backend!');
  });
});
