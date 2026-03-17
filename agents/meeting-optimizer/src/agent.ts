import { BaseAgent } from "@agentkit/core";
import type { HrvReading, HeartRateReading } from "@agentkit/core";
import type { MeetingOptimizerConfig } from "./config.js";

export interface TeamMemberEnergy {
  userId: string;
  hrvReadings: HrvReading[];
  heartRateReadings: HeartRateReading[];
}

export interface MeetingOptimizerSenseData {
  teamEnergyCurves: TeamMemberEnergy[];
}

export interface AttendeeEnergy {
  userId: string;
  energyScore: number;
}

export interface RankedSlot {
  time: string;
  score: number;
  attendeeEnergy: AttendeeEnergy[];
}

export interface OptimalMeetingSlots {
  rankedSlots: RankedSlot[];
}

export class MeetingOptimizerAgent extends BaseAgent<
  MeetingOptimizerConfig,
  MeetingOptimizerSenseData,
  OptimalMeetingSlots
> {
  static readonly meta = {
    id: "meeting-optimizer",
    name: "Meeting Optimizer",
    slug: "meeting-optimizer",
    description:
      "Reads team HRV and energy data to find when everyone peaks for meetings.",
    category: "productivity" as const,
    price: 59,
    dataRequirements: ["hrv", "heart_rate"],
  };

  async sense(): Promise<MeetingOptimizerSenseData> {
    throw new Error(
      "Not yet implemented — use sleep-coach as reference",
    );
  }

  async think(_data: MeetingOptimizerSenseData): Promise<OptimalMeetingSlots> {
    throw new Error(
      "Not yet implemented — use sleep-coach as reference",
    );
  }

  async act(_decision: OptimalMeetingSlots): Promise<void> {
    throw new Error(
      "Not yet implemented — use sleep-coach as reference",
    );
  }
}
