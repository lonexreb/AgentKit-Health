import { z } from "zod";
import { BaseAgentConfigSchema } from "@agentkit/core";

export const BurnoutDetectorConfigSchema = BaseAgentConfigSchema.extend({
  stressThreshold: z.number().min(1).max(10).default(7),
  minHrvBaseline: z.number().positive().default(40),
  maxWeeklySleepDebt: z.number().positive().default(10),
});

export type BurnoutDetectorConfig = z.infer<typeof BurnoutDetectorConfigSchema>;
