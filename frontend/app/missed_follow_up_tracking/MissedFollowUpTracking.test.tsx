import { render, screen, fireEvent } from '@testing-library/react';
import MissedFollowUpTracking from './MissedFollowUpTracking';
import { MockedProvider } from '@apollo/client/testing';

describe('MissedFollowUpTracking', () => {
  it('renders correctly', () => {
    render(<MockedProvider><MissedFollowUpTracking /></MockedProvider>);
    expect(screen.getByPlaceholderText('Enter Lead ID')).toBeInTheDocument();
  });

  it('shows error on invalid lead ID', async () => {
    render(<MockedProvider><MissedFollowUpTracking /></MockedProvider>);
    fireEvent.change(screen.getByPlaceholderText('Enter Lead ID'), { target: { value: -1 } });
    fireEvent.click(screen.getByText('Flag Missed Follow-up'));
    expect(await screen.findByText('Invalid lead ID.')).toBeInTheDocument();
  });
});