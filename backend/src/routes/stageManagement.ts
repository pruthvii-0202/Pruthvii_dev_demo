import { Router } from 'express';
import { updateStage } from '../controllers/stageManagementController';
import { authenticateJWT } from '../middleware/auth';
import { rateLimit } from '../middleware/rateLimit';

const router = Router();

router.post('/api/v1/stage-management', authenticateJWT, rateLimit, updateStage);

export default router;