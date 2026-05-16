import request from 'supertest';
import app from '../app';

describe('POST /api/v1/leads/reassign_cold', () => {
  it('should reassign cold leads successfully', async () => {
    const response = await request(app)
      .post('/api/v1/leads/reassign_cold')
      .set('Cookie', 'jwt=token')
      .send({ tenant_id: 1 });

    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Cold leads reassigned successfully.');
  });

  it('should return 403 for non-admin users', async () => {
    const response = await request(app)
      .post('/api/v1/leads/reassign_cold')
      .set('Cookie', 'jwt=token')
      .send({ tenant_id: 1 });

    expect(response.status).toBe(403);
  });

  it('should return 400 for invalid request', async () => {
    const response = await request(app)
      .post('/api/v1/leads/reassign_cold')
      .set('Cookie', 'jwt=token')
      .send({});

    expect(response.status).toBe(400);
  });
});