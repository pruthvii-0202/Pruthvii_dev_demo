import { render, screen } from '@testing-library/react';
import FollowUpScheduler from '../lead/follow_up_scheduler';
import { MockService } from '@/tests/utils';

describe('FollowUpScheduler', () => {
  it('renders correctly', () => {
    render(<MockService><FollowUpScheduler /></MockService>);
    expect(screen.getByLabelText('Lead ID')).toBeInTheDocument();
    expect(screen.getByLabelText('Follow-up Date')).toBeInTheDocument();
  });

  it('displays error message for empty fields', async () => {
    render(<MockService><FollowUpScheduler /></MockService>);
    await screen.findByLabelText('Schedule Follow-up').click();
    expect(await screen.findByText('Lead ID is required.')).toBeInTheDocument();
    expect(await screen.findByText('Follow-up date is required.')).toBeInTheDocument();
  });
});