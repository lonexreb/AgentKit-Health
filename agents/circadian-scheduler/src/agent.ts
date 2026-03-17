import { BaseAgent } from "@agentkit/core";
import type { HrvReading, HeartRateReading, SleepSession } from "@agentkit/core";
import type { CircadianSchedulerConfig } from "./config.js";

export interface CircadianSenseData {
  hrvReadings: HrvReading[];
  heartRateReadings: HeartRateReading[];
  sleepSessions: SleepSession[];
}

export interface PeakWindow {
  startTime: string;
  endTime: string;
  energyScore: number;
}

export interface TaskAssignment {
  taskCategory: string;
  window: PeakWindow;
  rationale: string;
}

export interface OptimalSchedule {
  peakWindows: PeakWindow[];
  taskAssignments: TaskAssignment[];
}

export class CircadianSchedulerAgent extends BaseAgent<
  CircadianSchedulerConfig,
  CircadianSenseData,
  OptimalSchedule
> {
  static readonly meta = {
    id: "circadian-scheduler",
    name: "Circadian Scheduler",
    slug: "circadian-scheduler",
    description:
      "Reads your energy curve and auto-schedules tasks in optimal windows.",
    category: "productivity" as const,
    price: 49,
    dataRequirements: ["hrv", "heart_rate", "sleep"],
  };

  async sense(): Promise<CircadianSenseData> {
    throw new Error(
      "Not yet implemented — use sleep-coach as reference",
    );
  }

  async think(_data: CircadianSenseData): Promise<OptimalSchedule> {
    throw new Error(
      "Not yet implemented — use sleep-coach as reference",
    );
  }

  async act(_decision: OptimalSchedule): Promise<void> {
    throw new Error(
      "Not yet implemented — use sleep-coach as reference",
    );
  }
}
