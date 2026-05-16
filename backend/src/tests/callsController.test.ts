import request from 'supertest';
import app from '../app';
import { createUserAndLogin } from '../utils/testHelper';

describe('POST /api/v1/calls', () => {
  it('should initiate a call', async () => {
    const agent = await createUserAndLogin('agent');
    const response = await request(app)
      .post('/api/v1/calls')
      .set('Cookie', `jwt=${agent.token}`)
      .send({ lead_id: 1 });
    expect(response.status).toEqual(200);
    expect(response.body.message).toEqual('Call initiated');
  });

  it('should return 400 for invalid lead_id', async () => {
    const agent = await createUserAndLogin('agent');
    const response = await request(app)
      .post('/api/v1/calls')
      .set('Cookie', `jwt=${agent.token}`)
      .send({ lead_id: -1 });
    expect(response.status).toEqual(400);
  });

  it('should return 429 for rate limit exceeded', async () => {
    const agent = await createUserAndLogin('agent');
    // Simulate hitting the rate limit
    for (let i = 0; i < 61; i++) {
      await request(app)
        .post('/api/v1/calls')
        .set('Cookie', `jwt=${agent.token}`)
        .send({ lead_id: 1 });
    }
    const response = await request(app)
      .post('/api/v1/calls')
      .set('Cookie', `jwt=${agent.token}`)
      .send({ lead_id: 1 });
    expect(response.status).toEqual(429);
  });
});