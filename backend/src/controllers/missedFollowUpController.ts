import { Request, Response } from 'express';
import { z } from 'zod';
import { createMissedFollowUp } from '../services/missedFollowUpService';

const missedFollowUpSchema = z.object({
  lead_id: z.number().int().positive().nonnegative()
});

export const flagMissedFollowUp = async (req: Request, res: Response) => {
  const parsed = missedFollowUpSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid lead ID.' });
  }

  const { lead_id } = parsed.data;
  try {
    await createMissedFollowUp(req.user.id, lead_id);
    return res.status(200).json({ message: 'Missed follow-up flagged successfully.' });
  } catch (error) {
    return res.status(500).json({ error: 'Internal server error.' });
  }
};