import request from 'supertest';
import app from '../app';

describe('POST /api/v1/lead_assignments', () => {
  it('should return 403 if not authorized', async () => {
    const response = await request(app)
      .post('/api/v1/lead_assignments')
      .set('Cookie', 'token=invalid')
      .send({});
    expect(response.status).toBe(403);
  });

  it('should return 200 on successful assignment', async () => {
    const response = await request(app)
      .post('/api/v1/lead_assignments')
      .set('Cookie', 'token=valid')
      .send({});
    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Leads assigned successfully.');
  });

  it('should return 500 on error', async () => {
    jest.spyOn(service, 'assignLeads').mockImplementation(() => {
      throw new Error('Error');
    });
    const response = await request(app)
      .post('/api/v1/lead_assignments')
      .set('Cookie', 'token=valid')
      .send({});
    expect(response.status).toBe(500);
  });
});