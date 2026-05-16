import { pgClient } from '../db';
import { sendToWhatsApp } from '../utils/whatsappAPI';
import { logError } from '../utils/logger';

export const sendMessageToWhatsAppAPI = async (agent_id: string, lead_id: string, message_content: string) => {
  try {
    const result = await sendToWhatsApp(lead_id, message_content);
    await pgClient.query('INSERT INTO whatsapp_messages (agent_id, lead_id, message_content, status) VALUES ($1, $2, $3, $4)', [agent_id, lead_id, message_content, result.status]);
    return result;
  } catch (error) {
    logError({ message: 'Failed sending WhatsApp message', error });
    throw new Error('WhatsApp service is currently unavailable.');
  }
};