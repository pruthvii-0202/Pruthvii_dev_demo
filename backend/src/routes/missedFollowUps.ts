import { Router } from 'express';
import { flagMissedFollowUp } from '../controllers/missedFollowUpController';
import { authenticate, authorize } from '../middleware/auth';
import rateLimit from '../middleware/rateLimit';

const router = Router();

router.post('/', authenticate, authorize('sales_agent'), rateLimit, flagMissedFollowUp);

export default router;