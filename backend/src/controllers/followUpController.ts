import { Request, Response } from 'express';
import { z } from 'zod';
import { db } from '../db';
import { logError } from '../utils/logger';

const followUpSchema = z.object({
  lead_id: z.number().int().positive().nonnegative().refine(async (lead_id) => {
    const lead = await db.leads.findUnique({ where: { id: lead_id } });
    return lead !== null;
  }, { message: 'Lead not found.' }),
  follow_up_date: z.string().refine(value => new Date(value) > new Date(Date.now() + 60 * 1000), {
    message: 'Follow-up date must be in the future.'
  })
});

export const createFollowUp = async (req: Request, res: Response) => {
  try {
    const validatedData = followUpSchema.parse(req.body);
    const { lead_id, follow_up_date } = validatedData;
    const { tenant_id, user_id } = req;

    const followUp = await db.follow_ups.create({
      data: {
        lead_id,
        follow_up_date: new Date(follow_up_date),
        agent_id: user_id,
        tenant_id
      }
    });

    return res.status(201).json({ message: 'Follow-up created successfully', follow_up_id: followUp.id });
  } catch (error) {
    logError('Failed follow-up scheduling attempt', { lead_id: req.body.lead_id, error: error.message });
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors[0].message });
    }
    return res.status(500).json({ error: 'Internal server error' });
  }
};