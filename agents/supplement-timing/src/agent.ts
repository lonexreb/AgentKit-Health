import { BaseAgent } from "@agentkit/core";
import type { SleepSession, HrvReading, BodyComposition } from "@agentkit/core";
import type { SupplementTimingConfig } from "./config.js";

export interface SupplementSenseData {
  sleepSessions: SleepSession[];
  hrvReadings: HrvReading[];
  bodyComposition: BodyComposition[];
}

export interface SupplementEntry {
  supplement: string;
  time: string;
  dosage: string;
  reasoning: string;
}

export interface SupplementSchedule {
  schedule: SupplementEntry[];
}

export class SupplementTimingAgent extends BaseAgent<
  SupplementTimingConfig,
  SupplementSenseData,
  SupplementSchedule
> {
  static readonly meta = {
    id: "supplement-timing",
    name: "Supplement Timing",
    slug: "supplement-timing",
    description:
      "Analyzes biomarkers and sleep to recommend optimal supplement timing.",
    category: "nutrition" as const,
    price: 39,
    dataRequirements: ["sleep", "hrv", "body_composition"],
  };

  async sense(): Promise<SupplementSenseData> {
    throw new Error(
      "Not yet implemented — use sleep-coach as reference",
    );
  }

  async think(_data: SupplementSenseData): Promise<SupplementSchedule> {
    throw new Error(
      "Not yet implemented — use sleep-coach as reference",
    );
  }

  async act(_decision: SupplementSchedule): Promise<void> {
    throw new Error(
      "Not yet implemented — use sleep-coach as reference",
    );
  }
}
