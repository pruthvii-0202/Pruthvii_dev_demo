import { Pool } from 'pg';
import { sanitizeInput } from '../utils/sanitizeInput';

const pool = new Pool();

export const initiateCallService = async (agent_id: string, lead_id: number, tenant_id: string) => {
  // Simulate masked number generation
  const masked_number = '123-456-7890'; // replace with actual masking logic

  const result = await pool.query(
    'INSERT INTO calls (agent_id, lead_id, masked_number, status, tenant_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
    [agent_id, lead_id, masked_number, 'initiated', tenant_id]
  );
  return result.rows[0];
};