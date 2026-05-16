import { db } from '../db';
import { Lead } from '../types';

export const addLeadService = async (leadData: Lead) => {
  const { customer_name, email, phone_number, tenant_id, agent_id } = leadData;
  const result = await db.query(`
    INSERT INTO leads (id, tenant_id, agent_id, customer_name, email, phone_number) 
    VALUES (uuid_generate_v4(), $1, $2, $3, $4, $5)
    RETURNING id;
  `, [tenant_id, agent_id, customer_name, email, phone_number]);
  return result.rows[0];
};