import { Router } from 'express';
import { sendWhatsAppMessage } from '../controllers/whatsappController';
import { authenticate } from '../middleware/auth';
import { rateLimit } from '../middleware/rateLimit';

const router = Router();

router.post('/send', authenticate, rateLimit, sendWhatsAppMessage);

export default router;