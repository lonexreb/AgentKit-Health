import { BaseAgent } from "@agentkit/core";
import type {
  ActivitySummary,
  HrvReading,
  SleepSession,
  HeartRateReading,
} from "@agentkit/core";
import type { RecoveryAgentConfig } from "./config.js";

export interface RecoverySenseData {
  activitySummaries: ActivitySummary[];
  hrvReadings: HrvReading[];
  sleepSessions: SleepSession[];
  heartRateReadings: HeartRateReading[];
}

export interface TrainingAdjustment {
  intensityRecommendation: "reduce" | "maintain" | "increase";
  restDays: number;
  modifications: string[];
}

export class RecoveryAgent extends BaseAgent<
  RecoveryAgentConfig,
  RecoverySenseData,
  TrainingAdjustment
> {
  static readonly meta = {
    id: "recovery-agent",
    name: "Recovery Agent",
    slug: "recovery-agent",
    description:
      "For athletes — analyzes strain and recovery to adjust training plans.",
    category: "recovery" as const,
    price: 59,
    dataRequirements: ["activity", "hrv", "sleep", "heart_rate"],
  };

  async sense(): Promise<RecoverySenseData> {
    throw new Error(
      "Not yet implemented — use sleep-coach as reference",
    );
  }

  async think(_data: RecoverySenseData): Promise<TrainingAdjustment> {
    throw new Error(
      "Not yet implemented — use sleep-coach as reference",
    );
  }

  async act(_decision: TrainingAdjustment): Promise<void> {
    throw new Error(
      "Not yet implemented — use sleep-coach as reference",
    );
  }
}
