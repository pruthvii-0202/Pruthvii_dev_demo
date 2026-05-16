import request from 'supertest';
import app from '../app';

describe('POST /api/v1/leads/import', () => {
  it('should import leads successfully', async () => {
    const res = await request(app)
      .post('/api/v1/leads/import')
      .set('Cookie', 'token=valid_token')
      .attach('file', 'path/to/sample.csv');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('success', true);
  });

  it('should return error for invalid file format', async () => {
    const res = await request(app)
      .post('/api/v1/leads/import')
      .set('Cookie', 'token=valid_token')
      .attach('file', 'path/to/invalid.pdf');
    expect(res.statusCode).toEqual(400);
    expect(res.body).toHaveProperty('error', 'Invalid file format.');
  });

  it('should return error for missing required fields', async () => {
    const res = await request(app)
      .post('/api/v1/leads/import')
      .set('Cookie', 'token=valid_token')
      .attach('file', 'path/to/missing_fields.csv');
    expect(res.statusCode).toEqual(400);
    expect(res.body).toHaveProperty('error', 'Missing required fields.');
  });
});