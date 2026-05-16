import { prisma } from '../db/client';
import { User } from '../types';

export const updateLeadStage = async (data: { lead_id: number; stage_name: string }, user: User) => {
    const lead = await prisma.leads.findUnique({
        where: { id: data.lead_id, tenant_id: user.tenant_id },
    });

    if (!lead || lead.agent_id !== user.id) {
        throw new Error('You do not have permission to perform this action');
    }

    if (data.stage_name === 'Exploration' && lead.stage_name === 'Closed') {
        throw new Error('You cannot move a closed lead back to exploration');
    }

    const updatedLeadStage = await prisma.lead_stages.upsert({
        where: { lead_id: data.lead_id },
        update: { stage_name: data.stage_name },
        create: { lead_id: data.lead_id, stage_name: data.stage_name },
    });

    return { lead_id: updatedLeadStage.lead_id, stage_name: updatedLeadStage.stage_name };
};