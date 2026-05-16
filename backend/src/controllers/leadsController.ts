import { Request, Response } from 'express';
import { tagLeadRequestSchema } from '../utils/validationSchemas';
import { db } from '../db';

export const tagLead = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { tag } = req.body;
    const tenantId = req.tenantId;
    const agentId = req.agentId;

    const validation = tagLeadRequestSchema.safeParse(req.body);
    if (!validation.success) {
        return res.status(400).json({ error: 'Invalid tag value.' });
    }

    try {
        const existingLead = await db.leads.findFirst({
            where: {
                id: id,
                tenant_id: tenantId,
                agent_id: agentId
            }
        });

        if (!existingLead) {
            return res.status(404).json({ error: 'Lead not found.' });
        }

        if (existingLead.tag) {
            return res.status(400).json({ error: 'Lead is already tagged.' });
        }

        await db.leads.update({
            where: { id },
            data: { tag }
        });

        return res.status(200).json({ message: 'Lead tagged successfully.' });

    } catch (error) {
        console.error('Error tagging lead:', error);
        return res.status(500).json({ error: 'Internal server error.' });
    }
};