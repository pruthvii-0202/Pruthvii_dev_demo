import { Router } from 'express';
import { initiateCall } from '../controllers/callsController';
import { authenticate } from '../middleware/auth';
import { rateLimit } from '../middleware/rateLimit';

const router = Router();

router.post('/', authenticate, rateLimit, initiateCall);

export default router;