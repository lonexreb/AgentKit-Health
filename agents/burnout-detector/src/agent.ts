import { BaseAgent } from "@agentkit/core";
import type { HrvReading, SleepSession, ActivitySummary } from "@agentkit/core";
import type { BurnoutDetectorConfig } from "./config.js";

export interface BurnoutSenseData {
  hrvTrends: HrvReading[];
  sleepSessions: SleepSession[];
  activityPatterns: ActivitySummary[];
}

export interface BurnoutRiskAssessment {
  score: number;
  riskLevel: "low" | "moderate" | "high" | "critical";
  contributingFactors: string[];
  recommendations: string[];
}

export class BurnoutDetectorAgent extends BaseAgent<
  BurnoutDetectorConfig,
  BurnoutSenseData,
  BurnoutRiskAssessment
> {
  static readonly meta = {
    id: "burnout-detector",
    name: "Burnout Detector",
    slug: "burnout-detector",
    description:
      "Tracks work hours, HRV, and sleep debt to alert before burnout hits.",
    category: "stress" as const,
    price: 49,
    dataRequirements: ["sleep", "hrv", "activity"],
  };

  async sense(): Promise<BurnoutSenseData> {
    throw new Error(
      "Not yet implemented — use sleep-coach as reference",
    );
  }

  async think(_data: BurnoutSenseData): Promise<BurnoutRiskAssessment> {
    throw new Error(
      "Not yet implemented — use sleep-coach as reference",
    );
  }

  async act(_decision: BurnoutRiskAssessment): Promise<void> {
    throw new Error(
      "Not yet implemented — use sleep-coach as reference",
    );
  }
}
