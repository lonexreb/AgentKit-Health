import { z } from "zod";
import { BaseAgentConfigSchema } from "@agentkit/core";

export const SleepCoachConfigSchema = BaseAgentConfigSchema.extend({
  thresholds: z.object({
    minSleepHours: z.number().min(0).max(24).default(7),
    maxSleepDebt: z.number().min(0).default(5),
    targetBedtime: z.string().default("23:00"),
    targetWakeTime: z.string().default("07:00"),
    minDeepSleepPct: z.number().min(0).max(100).default(15),
    minRemPct: z.number().min(0).max(100).default(20),
  }).default({}),
});

export type SleepCoachConfig = z.infer<typeof SleepCoachConfigSchema>;
