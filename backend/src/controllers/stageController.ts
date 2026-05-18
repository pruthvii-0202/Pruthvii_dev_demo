import { Request, Response } from 'express';
import { updateLeadStageInDB } from '../services/stageService';
import { z } from 'zod';

const updateLeadStageSchema = z.object({
  lead_id: z.number().nonnegative().int().refine(val => val > 0, "lead_id is required"),
  stage_name: z.enum(["Exploration", "Booking", "Closed"]).refine((val, ctx) => {
    if (val === 'Closed' && ctx.parent.stage_name === 'Exploration') {
      ctx.addIssue({message: "You cannot move a closed lead back to exploration"});
    }
    return true;
  }, "Invalid stage_name provided")
});

export const updateLeadStage = async (req: Request, res: Response) => {
  try {
    const validatedData = updateLeadStageSchema.parse(req.body);
    const result = await updateLeadStageInDB(validatedData, req.user.id);
    return res.status(200).json({ message: 'Lead stage updated successfully.', ...result });
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error(`Failed update attempt for lead ID: ${req.body.lead_id}`);
      return res.status(400).json({ message: error.errors[0].message });
    }
    return res.status(500).json({ message: 'Internal server error.' });
  }
};