import { Router } from 'express';
import { importLeads } from '../controllers/leadsController';
import { authenticate, authorize } from '../middleware/auth';
import rateLimit from 'express-rate-limit';

const router = Router();
const limiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 60
});

router.post('/import', authenticate, authorize('Sales Agent'), limiter, importLeads);

export default router;