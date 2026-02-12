import { PieChart, Pie, Tooltip, Legend, Cell, ResponsiveContainer } from "recharts";
import type { DailyMix } from "../api/types";

const COLORS = ['#4e79a7', '#f28e2b', '#e15759', '#76b7b2', '#59a14f', '#edc949', '#af7aa1', '#ff9da7', '#9c755f', '#bab0ab'];

type Props = { title: string, data: DailyMix };

export function DailyMixCard({ title, data }: Props) {
    const chartData = Object.entries(data.avgFuelPerc)
        .map(([name, value]) => ({ name, value }))
        .filter(x => x.value > 0);

    return (
        <div style={{ border: '1px solid #ddd', borderRadius: 12, padding: 16 }}>
            <h3 style={{ marginTop: 0 }}>{title}</h3>
            <div style={{ marginBottom: 8 }}>
                <strong>Clear energy:</strong> {data.cleanEnergyPercent.toFixed(2)}%
            </div>

            <div style={{ width: '100%', height: 200 }}>
                <ResponsiveContainer>
                    <PieChart>
                        <Pie data={chartData} dataKey="value" nameKey="name" outerRadius={90} label>
                            {chartData.map((_, idx) => (
                                <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend verticalAlign="bottom" height={48} />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div style={{ color: '#666' }}>{data.date}</div>
        </div>
    );
}