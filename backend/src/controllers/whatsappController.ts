import { Request, Response } from 'express';
import { z } from 'zod';
import { sendMessageToWhatsAppAPI } from '../services/whatsappService';
import { logError } from '../utils/logger';

const messageSchema = z.object({
  lead_id: z.string().uuid().nonempty({ message: 'Invalid lead ID.' }),
  message_content: z.string().nonempty({ message: 'Message content cannot be empty.' }),
});

export const sendWhatsAppMessage = async (req: Request, res: Response) => {
  try {
    const parsedData = messageSchema.parse(req.body);
    const { lead_id, message_content } = parsedData;
    const { agent_id } = req.user;

    const result = await sendMessageToWhatsAppAPI(agent_id, lead_id, message_content);
    return res.status(200).json({ message: 'Message sent successfully!', status: result.status });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors[0].message });
    }

    logError(req, error);
    if (error.message === 'Rate limit exceeded.') {
      return res.status(429).json({ error: 'Rate limit exceeded.' });
    }

    return res.status(503).json({ error: 'WhatsApp service is currently unavailable.' });
  }
};