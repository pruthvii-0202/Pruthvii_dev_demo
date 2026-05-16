import { Router } from 'express';
import { createFollowUp } from '../controllers/followUpController';
import { authenticate, authorize } from '../middleware/auth';
import rateLimit from 'express-rate-limit';

const router = Router();

const limiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 60,
  message: { error: 'Too many requests, please try again later.' }
});

router.post('/', authenticate, authorize(['Sales Agent']), limiter, createFollowUp);

export default router;