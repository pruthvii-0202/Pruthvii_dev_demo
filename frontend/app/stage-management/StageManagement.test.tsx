import { render, screen, fireEvent } from '@testing-library/react';
import StageManagement from './StageManagement';

test('renders stage management component', () => {
    render(<StageManagement />);
    const selectElement = screen.getByLabelText(/Stage Name/i);
    expect(selectElement).toBeInTheDocument();
});

test('shows success message on stage update', async () => {
    jest.spyOn(window, 'fetch').mockImplementationOnce(() => Promise.resolve({ ok: true }));
    render(<StageManagement />);
    fireEvent.click(screen.getByText(/Update Stage/i));
    expect(await screen.findByText(/Lead stage updated successfully./i)).toBeInTheDocument();
});

test('shows error message for invalid stage', async () => {
    jest.spyOn(window, 'fetch').mockImplementationOnce(() => Promise.resolve({ ok: false }));
    render(<StageManagement />);
    fireEvent.click(screen.getByText(/Update Stage/i));
    expect(await screen.findByText(/You do not have permission to perform this action/i)).toBeInTheDocument();
});