import { Router } from 'express';
import { addLead } from '../controllers/leadsController';
import { authenticate } from '../middleware/auth';
import { rateLimit } from '../middleware/rateLimit';

const router = Router();

router.post('/', authenticate, rateLimit, addLead);

export default router;