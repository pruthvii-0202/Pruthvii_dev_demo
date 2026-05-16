import { Request, Response } from 'express';
import { assignLeads } from '../services/leadAssignmentService';

export const triggerAutoLeadAssignment = async (req: Request, res: Response) => {
  try {
    await assignLeads(req.user.tenant_id);
    return res.status(200).json({ message: 'Leads assigned successfully.' });
  } catch (error) {
    console.error('Lead assignment error:', error);
    return res.status(500).json({ status: 500, message: 'Internal Server Error' });
  }
};