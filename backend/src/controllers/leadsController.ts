import { Request, Response } from 'express';
import { z } from 'zod';
import { addLeadService } from '../services/leadsService';

const leadSchema = z.object({
  customer_name: z.string().max(255),
  email: z.string().email(),
  phone_number: z.string().max(20),
});

export const addLead = async (req: Request, res: Response) => {
  const tenant_id = req.user.tenant_id;
  const agent_id = req.user.id;
  try {
    const leadData = leadSchema.parse(req.body);
    const result = await addLeadService({...leadData, tenant_id, agent_id });
    res.status(201).json({ id: result.id, message: 'Lead successfully added!' });
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error(error.format());
      return res.status(400).json({ error: 'Validation Error', details: error.errors });
    }
    if (error.code === '23505') {
      return res.status(409).json({ error: 'Conflict', message: 'Email already exists' });
    }
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Something went wrong' });
  }
};