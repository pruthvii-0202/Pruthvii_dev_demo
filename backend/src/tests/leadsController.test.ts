import request from 'supertest';
import app from '../app';
import { db } from '../db';

describe('Leads Controller', () => {
    let agentId;
    let leadId;

    beforeAll(async () => {
        const agent = await db.agents.create({/* mock agent */});
        agentId = agent.id;
        const lead = await db.leads.create({ agent_id: agentId, tenant_id: agent.tenant_id });
        leadId = lead.id;
    });

    test('should tag a lead successfully', async () => {
        const response = await request(app)
            .post(`/api/v1/leads/${leadId}/tag`)
            .set('Cookie', `token=${validToken}`)
            .send({ tag: 'Hot' });

        expect(response.status).toBe(200);
        expect(response.body.message).toBe('Lead tagged successfully.');
    });

    test('should return 400 for already tagged lead', async () => {
        await request(app)
            .post(`/api/v1/leads/${leadId}/tag`)
            .set('Cookie', `token=${validToken}`)
            .send({ tag: 'Hot' });

        const response = await request(app)
            .post(`/api/v1/leads/${leadId}/tag`)
            .set('Cookie', `token=${validToken}`)
            .send({ tag: 'Hot' });

        expect(response.status).toBe(400);
        expect(response.body.error).toBe('Lead is already tagged.');
    });

    test('should return 404 for non-existing lead', async () => {
        const response = await request(app)
            .post(`/api/v1/leads/nonexistent-tagged/UUID/tag`)
            .set('Cookie', `token=${validToken}`)
            .send({ tag: 'Hot' });

        expect(response.status).toBe(404);
        expect(response.body.error).toBe('Lead not found.');
    });
});