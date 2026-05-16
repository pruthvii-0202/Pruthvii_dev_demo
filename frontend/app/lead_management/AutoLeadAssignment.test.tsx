import { render, screen, fireEvent } from '@testing-library/react';
import AutoLeadAssignment from './AutoLeadAssignment';
import api from '@/lib/api';

jest.mock('@/lib/api');

describe('AutoLeadAssignment', () => {
  test('triggers lead assignment', async () => {
    (api.post as jest.Mock).mockResolvedValue({});
    render(<AutoLeadAssignment />);
    const button = screen.getByText(/Trigger Lead Assignment/i);
    fireEvent.click(button);
    expect(await screen.findByText(/Leads assigned successfully/i)).toBeInTheDocument();
  });

  test('handles assignment failure', async () => {
    (api.post as jest.Mock).mockRejectedValue(new Error('Error'));
    render(<AutoLeadAssignment />);
    const button = screen.getByText(/Trigger Lead Assignment/i);
    fireEvent.click(button);
    expect(await screen.findByText(/Failed to assign leads/i)).toBeInTheDocument();
  });
});