import { Router } from 'express';
import { validateStageChange, authorize } from '../middleware/validate';
import { updateLeadStage } from '../controllers/stageController';

const router = Router();

router.post('/', validateStageChange, authorize(['Sales Agent']), updateLeadStage);

export default router;