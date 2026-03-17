import { BaseAgent } from "@agentkit/core";
import type { ActivitySummary, SleepSession } from "@agentkit/core";
import type { NutritionTimingConfig } from "./config.js";

export interface NutritionSenseData {
  activitySummaries: ActivitySummary[];
  sleepSessions: SleepSession[];
}

export interface MealWindow {
  mealNumber: number;
  startTime: string;
  endTime: string;
  rationale: string;
}

export interface EatingWindowProtocol {
  mealWindows: MealWindow[];
  fastingStart: string;
  fastingEnd: string;
}

export class NutritionTimingAgent extends BaseAgent<
  NutritionTimingConfig,
  NutritionSenseData,
  EatingWindowProtocol
> {
  static readonly meta = {
    id: "nutrition-timing",
    name: "Nutrition Timing",
    slug: "nutrition-timing",
    description:
      "Monitors activity and circadian rhythm to find optimal eating windows.",
    category: "nutrition" as const,
    price: 39,
    dataRequirements: ["activity", "sleep"],
  };

  async sense(): Promise<NutritionSenseData> {
    throw new Error(
      "Not yet implemented — use sleep-coach as reference",
    );
  }

  async think(_data: NutritionSenseData): Promise<EatingWindowProtocol> {
    throw new Error(
      "Not yet implemented — use sleep-coach as reference",
    );
  }

  async act(_decision: EatingWindowProtocol): Promise<void> {
    throw new Error(
      "Not yet implemented — use sleep-coach as reference",
    );
  }
}
