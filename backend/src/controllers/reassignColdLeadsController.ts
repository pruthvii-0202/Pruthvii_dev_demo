import { Request, Response } from 'express';
import { z } from 'zod';
import { reassignColdLeads } from '../services/leadsService';
import { validateJWT, authorizeAdmin } from '../middleware/auth';

const requestSchema = z.object({
  tenant_id: z.number().int().positive()
});

export const reassignColdLeadsController = async (req: Request, res: Response) => {
  try {
    const { tenant_id } = requestSchema.parse(req.body);
    await reassignColdLeads(tenant_id);
    return res.status(200).json({ message: 'Cold leads reassigned successfully.' });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid request.', details: error.errors });
    }
    console.error(error);
    return res.status(500).json({ error: 'Internal server error.' });
  }
};