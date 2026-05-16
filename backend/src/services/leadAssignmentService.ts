import database from '../db';

export const assignLeads = async (tenant_id: string) => {
  const agents = await getAvailableAgents(tenant_id);
  const leads = await getLeadsForAssignment(tenant_id);

  if (agents.length === 0) {
    notifyAdminNoAgents(tenant_id);
    return;
  }

  for (const lead of leads) {
    for (const agent of agents) {
      if (await canAssignLead(agent.id)) {
        await assignLead(agent.id, lead.id, tenant_id);
        break;
      } else {
        console.log(`Skipped assignment for agent ${agent.id} due to lead limit.`);
      }
    }
  }
};

const getAvailableAgents = async (tenant_id: string) => {
  // Placeholder for fetching agents based on performance metrics, returns array of agents
};

const getLeadsForAssignment = async (tenant_id: string) => {
  // Placeholder for fetching leads that are unassigned.
};

const canAssignLead = async (agent_id: string) => {
  // Placeholder for checking if agent has less than 10 leads.
};

const assignLead = async (agent_id: string, lead_id: string, tenant_id: string) => {
  // Placeholder for actual lead assignment to DB.
};

const notifyAdminNoAgents = (tenant_id: string) => {
  // Placeholder for notifying admin.
};