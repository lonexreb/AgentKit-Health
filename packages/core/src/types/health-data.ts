export interface SleepSession {
  date: string;
  totalMinutes: number;
  deepMinutes: number;
  remMinutes: number;
  lightMinutes: number;
  awakeMinutes: number;
  efficiency: number;
  bedtime: string;
  wakeTime: string;
  heartRateAvg: number;
  hrvAvg: number;
}

export interface HrvReading {
  timestamp: string;
  value: number;
}

export interface ActivitySummary {
  date: string;
  steps: number;
  caloriesBurned: number;
  activeMinutes: number;
  strain: number;
}

export interface HeartRateReading {
  timestamp: string;
  bpm: number;
}

export interface BodyComposition {
  date: string;
  weight: number;
  bodyFat?: number;
}

export type HealthDataType =
  | "sleep"
  | "hrv"
  | "activity"
  | "heart_rate"
  | "body_composition";
