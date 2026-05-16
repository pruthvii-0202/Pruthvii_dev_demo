import { Request, Response } from 'express';
import { z } from 'zod';
import { initiateCallService } from '../services/callsService';

const callRequestSchema = z.object({
  lead_id: z.number().int().positive().or(z.string().length(0)).refine(val => val !== '', {
    message: 'Missing lead_id'
  }),
});

export const initiateCall = async (req: Request, res: Response) => {
  try {
    const validatedData = callRequestSchema.parse(req.body);
    const { lead_id } = validatedData;
    const result = await initiateCallService(req.user.agent_id, lead_id, req.user.tenant_id);
    return res.status(200).json({ message: 'Call initiated', masked_number: result.masked_number });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Invalid lead ID.' });
    }
    if (error.message === 'Rate limit exceeded.') {
      return res.status(429).json({ message: 'Rate limit exceeded. Please try again later.' });
    }
    return res.status(500).json({ message: 'Network issue.' });
  }
};