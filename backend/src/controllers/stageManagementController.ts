import { Request, Response } from 'express';
import { z } from 'zod';
import { updateLeadStage } from '../services/stageManagementService';

const UpdateStageSchema = z.object({
    lead_id: z.number().nonnegative().int().required(),
    stage_name: z.enum(['Exploration', 'Booking', 'Closed']),
});

export const updateStage = async (req: Request, res: Response) => {
    try {
        const validatedData = UpdateStageSchema.parse(req.body);
        const result = await updateLeadStage(validatedData, req.user);
        res.status(200).json({ message: 'Lead stage updated successfully.', ...result });
    } catch (error) {
        if (error instanceof z.ZodError) {
            console.error(`Failed update attempt for lead ID: ${req.body.lead_id}`);
            return res.status(400).json({ message: error.errors[0].message });
        }
        res.status(500).json({ error: 'Internal Server Error', message: error.message });
    }
};