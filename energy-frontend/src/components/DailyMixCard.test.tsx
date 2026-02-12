import { render, screen } from '@testing-library/react';
import { DailyMixCard } from './DailyMixCard';
import type { DailyMix } from '../api/types';

test('render clean energy percent', () => {
    const data: DailyMix = {
        date: '2026-02-06',
        avgFuelPerc: { gas: 50, wind: 30, solar: 20 },
        cleanEnergyPercent: 50,
    };

    render(<DailyMixCard title='Today' data={data} />);
    expect(screen.getByText(/Clear energy:/i)).toBeInTheDocument();
    expect(screen.getByText(/50\.00%/i)).toBeInTheDocument();
});