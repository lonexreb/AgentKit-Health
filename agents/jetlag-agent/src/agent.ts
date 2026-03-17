import { BaseAgent } from "@agentkit/core";
import type { SleepSession, ActivitySummary } from "@agentkit/core";
import type { JetlagAgentConfig } from "./config.js";

export interface JetlagSenseData {
  sleepSessions: SleepSession[];
  activitySummaries: ActivitySummary[];
  timezoneOffset: number;
}

export interface DailySchedule {
  day: number;
  lightExposure: { startTime: string; endTime: string; type: "seek" | "avoid" }[];
  targetSleepTime: string;
  targetWakeTime: string;
  caffeineCutoff: string;
}

export interface AdaptationProtocol {
  dailySchedules: DailySchedule[];
}

export class JetlagAgent extends BaseAgent<
  JetlagAgentConfig,
  JetlagSenseData,
  AdaptationProtocol
> {
  static readonly meta = {
    id: "jetlag-agent",
    name: "Jet Lag Agent",
    slug: "jetlag-agent",
    description:
      "Detects timezone changes and generates multi-day adaptation protocols.",
    category: "recovery" as const,
    price: 39,
    dataRequirements: ["sleep", "activity"],
  };

  async sense(): Promise<JetlagSenseData> {
    throw new Error(
      "Not yet implemented — use sleep-coach as reference",
    );
  }

  async think(_data: JetlagSenseData): Promise<AdaptationProtocol> {
    throw new Error(
      "Not yet implemented — use sleep-coach as reference",
    );
  }

  async act(_decision: AdaptationProtocol): Promise<void> {
    throw new Error(
      "Not yet implemented — use sleep-coach as reference",
    );
  }
}
