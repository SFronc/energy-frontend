import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ChargingForm } from './ChargingForm';

test('validates hours range', async () => {
    render(<ChargingForm />);
    const input = screen.getByRole('spinbutton');
    await userEvent.clear(input);
    await userEvent.type(input, '0');

    await userEvent.click(screen.getByRole('button', { name: /designate/i }));
    expect(await screen.findByText(/1\s*-\s*6/i)).toBeInTheDocument();
});