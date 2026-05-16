import db from '../db';
import { v4 as uuidv4 } from 'uuid';

export const reassignColdLeads = async (tenant_id: number) => {
  const coldLeads = await db.leads.findMany({
    where: {
      tenant_id,
      last_engagement_date: {
        lt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
      }
    }
  });

  if (coldLeads.length === 0) {
    console.log('No leads to reassign this time.');
    return;
  }

  // Retrieve agents with fewer than 10 leads
  const availableAgents = await db.agents.findMany({
    where: {
      tenant_id,
      leads: {
        count: { lt: 10 }
      }
    }
  });

  for (const lead of coldLeads) {
    if (availableAgents.length === 0) {
      console.log('No available agents to reassign leads.');
      return;
    }

    // Reassign the lead to a random available agent
    const randomAgent = availableAgents[Math.floor(Math.random() * availableAgents.length)];
    await db.leads.update({
      where: { id: lead.id },
      data: { agent_id: randomAgent.id }
    });
    console.log(`Lead ID ${lead.id} reassigned to Agent ID ${randomAgent.id}.`);
  }
};