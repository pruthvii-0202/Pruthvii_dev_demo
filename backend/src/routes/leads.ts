import { Router } from 'express';
import { tagLead } from '../controllers/leadsController';
import { authenticate, authorize } from '../middleware/auth';
import rateLimit from '../middleware/rateLimit';

const router = Router();

router.post('/:id/tag', authenticate, authorize(['Sales Agent']), rateLimit(60), tagLead);

export default router;