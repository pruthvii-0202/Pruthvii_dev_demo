import request from 'supertest';
import app from '../app';
import { createTestAgent } from './utils';

describe('WhatsApp Message Controller', () => {
  test('should send message successfully', async () => {
    const agent = await createTestAgent();
    const response = await request(app)
      .post('/api/v1/whatsapp/send')
      .set('Cookie', `token=${agent.token}`)
      .send({ lead_id: agent.lead_id, message_content: 'Hello!' });
    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Message sent successfully!');
  });

  test('should return 400 for invalid lead ID', async () => {
    const agent = await createTestAgent();
    const response = await request(app)
      .post('/api/v1/whatsapp/send')
      .set('Cookie', `token=${agent.token}`)
      .send({ lead_id: 'invalid_uuid', message_content: 'Hello!' });
    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Invalid lead ID.');
  });

  test('should return 429 if rate limit exceeded', async () => {
    const agent = await createTestAgent();
    // simulate 60 requests
    await Promise.all(Array.from({ length: 60 }).map(() => request(app)
      .post('/api/v1/whatsapp/send')
      .set('Cookie', `token=${agent.token}`)
      .send({ lead_id: agent.lead_id, message_content: 'Hello!' })));
    const response = await request(app)
      .post('/api/v1/whatsapp/send')
      .set('Cookie', `token=${agent.token}`)
      .send({ lead_id: agent.lead_id, message_content: 'Hello!' });
    expect(response.status).toBe(429);
    expect(response.body.error).toBe('Rate limit exceeded.');
  });

  test('should return 503 for WhatsApp service down', async () => {
    const agent = await createTestAgent();
    jest.spyOn(api, 'sendMessageToWhatsAppAPI').mockImplementation(() => {
      throw new Error('WhatsApp service is currently unavailable.');
    });
    const response = await request(app)
      .post('/api/v1/whatsapp/send')
      .set('Cookie', `token=${agent.token}`)
      .send({ lead_id: agent.lead_id, message_content: 'Hello!' });
    expect(response.status).toBe(503);
    expect(response.body.error).toBe('WhatsApp service is currently unavailable.');
  });
});