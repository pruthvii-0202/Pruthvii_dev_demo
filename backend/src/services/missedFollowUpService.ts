import { db } from '../db';
import { v4 as uuidv4 } from 'uuid';

export const createMissedFollowUp = async (agent_id: string, lead_id: number) => {
  const tenant_id = extractTenantIdFromJWT(); // assuming this function is implemented to get tenant_id
  const result = await db.query(
    'INSERT INTO missed_follow_ups (id, lead_id, agent_id, tenant_id) VALUES ($1, $2, $3, $4)',
    [uuidv4(), lead_id, agent_id, tenant_id]
  );
  return result;
};