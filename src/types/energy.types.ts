/**
 * Energy Monitoring Type Definitions
 */

export interface PowerReading {
  time: string;
  power: number;
}

export interface RoomUsage {
  room: string;
  kwh: number;
}

export interface DailyUsage {
  day: string;
  kwh: number;
}

export interface MonthlyUsage {
  month: string;
  kwh: number;
}

export interface EnergyData {
  daily: PowerReading[];
  roomUsage: RoomUsage[];
  weekly: DailyUsage[];
  monthly: MonthlyUsage[];
}
