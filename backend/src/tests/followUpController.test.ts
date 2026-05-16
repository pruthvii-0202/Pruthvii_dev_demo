import request from 'supertest';
import app from '../app';
import { db } from '../db';

afterEach(async () => {
  await db.follow_ups.deleteMany();
});

describe('POST /api/v1/follow_ups', () => {
  it('should create a follow-up successfully', async () => {
    const res = await request(app).post('/api/v1/follow_ups').send({
      lead_id: 1,
      follow_up_date: new Date(Date.now() + 1000 * 60 * 5).toISOString()
    });
    expect(res.status).toBe(201);
    expect(res.body.message).toBe('Follow-up created successfully');
  });

  it('should return 400 if follow-up date is not in the future', async () => {
    const res = await request(app).post('/api/v1/follow_ups').send({
      lead_id: 1,
      follow_up_date: new Date(Date.now() - 1000 * 60).toISOString()
    });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Follow-up date must be in the future.');
  });

  it('should return 404 if lead is not found', async () => {
    const res = await request(app).post('/api/v1/follow_ups').send({
      lead_id: 999,
      follow_up_date: new Date(Date.now() + 1000 * 60 * 5).toISOString()
    });
    expect(res.status).toBe(404);
    expect(res.body.error).toBe('Lead not found.');
  });
});