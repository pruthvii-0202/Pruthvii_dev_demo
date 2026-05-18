import request from 'supertest';
import app from '../app';

describe('Stage Management', () => {
  it('should update the stage for valid input', async () => {
    const response = await request(app)
      .post('/api/v1/stage-management')
      .set('Cookie', 'token=mockedToken')
      .send({ lead_id: 1, stage_name: 'Booking' });
    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Lead stage updated successfully.');
  });

  it('should return 403 for invalid stage movement', async () => {
    const response = await request(app)
      .post('/api/v1/stage-management')
      .set('Cookie', 'token=mockedToken')
      .send({ lead_id: 1, stage_name: 'Exploration' });
    expect(response.status).toBe(403);
    expect(response.body.message).toBe('You do not have permission to perform this action');
  });

  it('should return 400 for invalid stage name', async () => {
    const response = await request(app)
      .post('/api/v1/stage-management')
      .set('Cookie', 'token=mockedToken')
      .send({ lead_id: 1, stage_name: 'InvalidStage' });
    expect(response.status).toBe(400);
    expect(response.body.message).toBe('Invalid stage_name provided');
  });
});