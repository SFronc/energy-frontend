import type { DailyMix, ChargingWindow } from "./types";

async function readError(res: Response) {
    const text = await res.text();
    try {
        return JSON.stringify(JSON.parse(text));
    }
    catch {
        return text;
    }
}

export async function fetchDailyMix(): Promise<DailyMix[]> {
    const res = await fetch('/api/mix/daily');
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${await readError(res)}`);
    return res.json();
}

export async function fetchChargingWindow(hours: number): Promise<ChargingWindow> {
    const res = await fetch(`/api/charging-window?hours=${hours}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${await readError(res)}`);
    return res.json();
}