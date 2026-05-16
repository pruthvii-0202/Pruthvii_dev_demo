import { Request, Response } from 'express';
import { z } from 'zod';
import { importLeadsService } from '../services/leadsService';

const leadSchema = z.object({
  file: z.instanceof(File).refine(
    (file) => ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'text/csv'].includes(file.type),
    { message: 'File is required and must be in Excel/CSV format.' }
  )
});

export const importLeads = async (req: Request, res: Response) => {
  try {
    const { file } = req.body;
    const tenant_id = req.user.tenant_id;
    const agent_id = req.user.id;

    const result = await importLeadsService(file, tenant_id, agent_id);
    res.status(200).json({ success: true, message: 'Leads imported successfully.', imported_leads_count: result });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid file format.', details: error.errors });
    }
    console.error('Import failed:', { error, user_id: req.user.id, tenant_id: req.user.tenant_id });
    return res.status(500).json({ error: 'Failed to import leads. Check the file format or required fields.' });
  }
};