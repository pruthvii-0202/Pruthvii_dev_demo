import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ClickToCall from './click-to-call';
import api from '../../lib/api';

jest.mock('../../lib/api');

describe('ClickToCall Component', () => {
  it('should render correctly', () => {
    render(<ClickToCall />);
    expect(screen.getByPlaceholderText('Enter lead ID')).toBeInTheDocument();
    expect(screen.getByText('Call Lead')).toBeInTheDocument();
  });

  it('should succeed on valid input', async () => {
    (api.post as jest.Mock).mockResolvedValueOnce({ data: { message: 'Call initiated' }});
    render(<ClickToCall />);
    fireEvent.change(screen.getByPlaceholderText('Enter lead ID'), { target: { value: '1' }});
    fireEvent.click(screen.getByText('Call Lead'));
    await waitFor(() => {
      expect(screen.getByText('Call initiated successfully.')).toBeInTheDocument();
    });
  });

  it('should show error message for invalid lead_id', async () => {
    (api.post as jest.Mock).mockRejectedValueOnce({ response: { status: 400 }});
    render(<ClickToCall />);
    fireEvent.change(screen.getByPlaceholderText('Enter lead ID'), { target: { value: '-1' }});
    fireEvent.click(screen.getByText('Call Lead'));
    await waitFor(() => {
      expect(screen.getByText('Invalid lead ID')).toBeInTheDocument();
    });
  });
});