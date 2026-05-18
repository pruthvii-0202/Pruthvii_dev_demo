import { updateLeadStageInDB } from '../services/stageService';
import { Pool } from 'pg';
jest.mock('pg');

describe('Stage Service', () => {
  it('should update lead stage correctly', async () => {
    const mockQuery = jest.fn();
    (Pool as jest.Mock).mockImplementation(() => ({ query: mockQuery }));
    const result = await updateLeadStageInDB({ lead_id: 1, stage_name: 'Booking' }, 'agentId');
    expect(mockQuery).toHaveBeenCalledWith(expect.any(String), expect.arrayContaining(['Booking', 1]));
    expect(result).toBeDefined();
  });
});