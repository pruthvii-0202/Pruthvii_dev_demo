import request from 'supertest';
import app from '../app';
import { db } from '../db';

describe('Leads Controller', () => {
  beforeEach(async () => {
    await db.query('DELETE FROM leads;');
  });

  it('should add a lead successfully', async () => {
    const response = await request(app)
      .post('/api/v1/leads')
      .set('Cookie', 'jwt=token')
      .send({ customer_name: 'John Doe', email: 'john@example.com', phone_number: '1234567890' });
    expect(response.status).toBe(201);
    expect(response.body.message).toBe('Lead successfully added!');
  });

  it('should return validation error for missing customer_name', async () => {
    const response = await request(app)
      .post('/api/v1/leads')
      .set('Cookie', 'jwt=token')
      .send({ email: 'john@example.com', phone_number: '1234567890' });
    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Validation Error');
  });

  it('should return error for duplicate email', async () => {
    await request(app)
      .post('/api/v1/leads')
      .set('Cookie', 'jwt=token')
      .send({ customer_name: 'John Doe', email: 'john@example.com', phone_number: '1234567890' });

    const response = await request(app)
      .post('/api/v1/leads')
      .set('Cookie', 'jwt=token')
      .send({ customer_name: 'Jane Doe', email: 'john@example.com', phone_number: '0987654321' });
    expect(response.status).toBe(409);
    expect(response.body.error).toBe('Conflict');
  });
});