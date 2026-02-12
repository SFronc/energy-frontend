export type DailyMix = {
    date: string;
    avgFuelPerc: Record<string, number>;
    cleanEnergyPercent: number;
};

export type ChargingWindow = {
    start: string;
    end: string;
    avgCleanEnergyPercent: number;
};