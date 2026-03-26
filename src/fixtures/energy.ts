import { subDays, subHours, startOfDay, addHours } from "date-fns";

export interface EnergyDataPoint {
  timestamp: Date;
  wattsTotal: number;
  kwhTotal: number;
  cost: number;
}

export interface DeviceEnergyBreakdown {
  deviceId: string;
  deviceName: string;
  wattsNow: number;
  kwhToday: number;
  kwhMonth: number;
  costToday: number;
  costMonth: number;
  percentOfTotal: number;
}

function generateHourlyData(days: number): EnergyDataPoint[] {
  const data: EnergyDataPoint[] = [];
  const now = new Date();

  for (let d = days; d >= 0; d--) {
    for (let h = 0; h < 24; h++) {
      const ts = addHours(startOfDay(subDays(now, d)), h);
      if (ts > now) break;

      // Morning peak, evening peak
      const morningFactor = h >= 6 && h <= 9 ? 1.4 : 1.0;
      const eveningFactor = h >= 17 && h <= 22 ? 1.6 : 1.0;
      const nightFactor = h >= 0 && h <= 5 ? 0.4 : 1.0;
      const baseWatts = 850;
      const watts = baseWatts * morningFactor * eveningFactor * nightFactor * (0.9 + Math.random() * 0.2);

      data.push({
        timestamp: ts,
        wattsTotal: parseFloat(watts.toFixed(1)),
        kwhTotal: parseFloat((watts / 1000).toFixed(3)),
        cost: parseFloat((watts / 1000 * 0.14).toFixed(4)),
      });
    }
  }
  return data;
}

export const MOCK_ENERGY_HOURLY = generateHourlyData(7);

export const MOCK_ENERGY_SUMMARY = {
  wattsNow: 1247,
  kwhToday: 14.3,
  kwhWeek: 98.7,
  kwhMonth: 412.5,
  costToday: 2.00,
  costWeek: 13.82,
  costMonth: 57.75,
  tariffRate: 0.14,
  baseloadWatts: 380,
};

export const MOCK_DEVICE_ENERGY: DeviceEnergyBreakdown[] = [
  { deviceId: "dev-plug-2", deviceName: "Office Power Strip", wattsNow: 280, kwhToday: 3.36, kwhMonth: 89.2, costToday: 0.47, costMonth: 12.49, percentOfTotal: 22.4 },
  { deviceId: "dev-plug-1", deviceName: "TV & Entertainment", wattsNow: 145, kwhToday: 1.74, kwhMonth: 46.5, costToday: 0.24, costMonth: 6.51, percentOfTotal: 11.6 },
  { deviceId: "dev-plug-3", deviceName: "Coffee Maker", wattsNow: 1200, kwhToday: 0.40, kwhMonth: 12.0, costToday: 0.06, costMonth: 1.68, percentOfTotal: 9.6 },
  { deviceId: "dev-therm-1", deviceName: "HVAC System", wattsNow: 0, kwhToday: 5.20, kwhMonth: 158.4, costToday: 0.73, costMonth: 22.18, percentOfTotal: 38.4 },
  { deviceId: "other", deviceName: "Other Devices", wattsNow: 622, kwhToday: 4.60, kwhMonth: 106.4, costToday: 0.64, costMonth: 14.90, percentOfTotal: 25.8 },
];
