import { useState } from "react";
import dayjs from "dayjs";
import type { ChargingWindow } from "../api/types";
import { fetchChargingWindow } from "../api/api";

export function ChargingForm() {
    const [hours, setHours] = useState<number>(2);
    const [result, setResult] = useState<ChargingWindow | null>(null);
    const [error, setError] = useState<String | null>(null);
    const [loading, setLoading] = useState(false);

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError(null);
        setResult(null);

        if (hours < 1 || hours > 6) {
            setError("Enter the number of hours from 1 to 6");
            return;
        }

        setLoading(true);

        try {
            const r = await fetchChargingWindow(hours);
            setResult(r);
        }
        catch (error: any) {
            setError(error?.message ?? 'Error');
        }
        finally {
            setLoading(false);
        }
    }

    return (
        <div style={{ border: '1px solid #ddd', borderRadius: 12, padding: 16 }}>
            <h3 style={{ marginTop: 0 }}>Optimal loading window</h3>

            <form onSubmit={onSubmit} style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                <label>
                    Charging time (1-6h):{' '}
                    <input
                        type="number"
                        min={1}
                        max={6}
                        value={hours}
                        onChange={(e) => setHours(Number(e.target.value))}
                        style={{ width: 80 }}
                    />
                </label>
                <button type="submit" disabled={loading}>
                    {loading ? 'Processing...' : 'Designate'}
                </button>
            </form>

            {error && <div style={{ marginTop: 12, color: 'crimson' }}>{error}</div>}

            {result && (
                <div style={{ marginTop: 12 }}>
                    <div><strong>Begin:</strong> {dayjs(result?.start).format('YYYY-MM-DD HH:mm')}</div>
                    <div><strong>End:</strong> {dayjs(result?.end).format('YYYY-MM-DD HH:mm')}</div>
                    <div><strong>Avg. clean energy:</strong> {result?.avgCleanEnergyPercent.toFixed(2)}%</div>
                </div>
            )}
        </div>
    );
}