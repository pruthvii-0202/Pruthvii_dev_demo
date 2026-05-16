import request from 'supertest';
import app from '../app';

describe('POST /api/v1/missed_follow_ups', () => {
  it('should return 400 for invalid lead ID', async () => {
    const response = await request(app)
      .post('/api/v1/missed_follow_ups')
      .send({ lead_id: -1 })
      .set('Cookie', 'token=test-token');
    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Invalid lead ID.');
  });

  it('should return 200 for valid lead ID', async () => {
    const response = await request(app)
      .post('/api/v1/missed_follow_ups')
      .send({ lead_id: 1 })
      .set('Cookie', 'token=test-token');
    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Missed follow-up flagged successfully.');
  });
});