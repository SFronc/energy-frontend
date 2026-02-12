import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { fetchDailyMix } from "./api/api";
import type { DailyMix } from "./api/types";
import { DailyMixCard } from "./components/DailyMixCard";
import { ChargingForm } from "./components/ChargingForm";

export default function App() {
  const [mix, setMix] = useState<DailyMix[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDailyMix()
      .then(setMix)
      .catch((e) => setError(e?.message ?? 'Error'));
  }, []);

  const titles = ['Today', 'Tommorow', 'Day after tommorow'];

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: 24 }}>
      <h1>Energy mix from UK + charging window</h1>
      <div style={{ color: '#666', marginBottom: 16 }}>
        {dayjs().format('YYYY-MM-DD')}
      </div>

      {error && <div style={{ color: 'crimson' }}>{error}</div>}
      {!mix && !error && <div>Loading data...</div>}

      {mix && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {mix.slice(0, 3).map((d, i) => (
            <DailyMixCard key={d.date} title={titles[i]} data={d} />
          ))}
        </div>
      )}

      <div style={{ marginTop: 16 }}>
        <ChargingForm />
      </div>
    </div >
  );
}