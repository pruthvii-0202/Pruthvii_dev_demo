import express from 'express';
import { triggerAutoLeadAssignment } from '../controllers/leadAssignmentController';
import { authenticate } from '../middleware/auth';
import { authorize } from '../middleware/rbac';
import rateLimit from 'express-rate-limit';

const router = express.Router();

const limiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 60
});

router.post('/', authenticate, authorize('Admin'), limiter, triggerAutoLeadAssignment);

export default router;