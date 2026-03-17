import { z } from "zod";
import { BaseAgentConfigSchema } from "@agentkit/core";

export const CircadianSchedulerConfigSchema = BaseAgentConfigSchema.extend({
  workStartHour: z.number().min(0).max(23).default(9),
  workEndHour: z.number().min(0).max(23).default(17),
  taskCategories: z.array(z.string()).default([]),
});

export type CircadianSchedulerConfig = z.infer<typeof CircadianSchedulerConfigSchema>;
