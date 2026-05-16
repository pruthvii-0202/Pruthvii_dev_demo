import { Router } from 'express';
import { reassignColdLeadsController } from '../controllers/reassignColdLeadsController';
import { validateJWT, rateLimit } from '../middleware';

const router = Router();
router.post('/reassign_cold', validateJWT, rateLimit, reassignColdLeadsController);

export default router;