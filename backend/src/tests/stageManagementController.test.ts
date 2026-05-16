import request from 'supertest';
import app from '../app';
import { prisma } from '../db/client';

describe('Stage Management Controller', () => {
    it('should update stage successfully', async () => {
        const lead = await prisma.leads.create({...}); // Create mock lead
        const response = await request(app)
            .post('/api/v1/stage-management')
            .set('Cookie', 'token=your_jwt_here')
            .send({ lead_id: lead.id, stage_name: 'Booking' });
        expect(response.status).toBe(200);
        expect(response.body.message).toBe('Lead stage updated successfully.');
    });

    it('should return 403 for unauthorized access', async () => {
        const response = await request(app)
            .post('/api/v1/stage-management')
            .send({ lead_id: 999, stage_name: 'Booking' });
        expect(response.status).toBe(403);
        expect(response.body.message).toBe('You do not have permission to perform this action');
    });

    it('should return 400 for invalid stage name', async () => {
        const lead = await prisma.leads.create({...}); // Create mock lead
        const response = await request(app)
            .post('/api/v1/stage-management')
            .set('Cookie', 'token=your_jwt_here')
            .send({ lead_id: lead.id, stage_name: 'Invalid Stage' });
        expect(response.status).toBe(400);
        expect(response.body.message).toBe('Invalid stage_name provided');
    });
});