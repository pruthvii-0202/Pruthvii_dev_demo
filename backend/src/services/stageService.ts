import { Pool } from 'pg';
import { getTenantId } from '../utils/getTenantId';

const pool = new Pool();

export const updateLeadStageInDB = async (data: { lead_id: number; stage_name: string }, agent_id: string) => {
  const tenant_id = getTenantId();
  const query = `UPDATE lead_stages SET stage_name = $1 WHERE lead_id = $2 AND tenant_id = $3 RETURNING lead_id, stage_name`;
  const values = [data.stage_name, data.lead_id, tenant_id];
  const { rows } = await pool.query(query, values);
  return rows[0];
};