import { z } from "zod";
import { BaseAgentConfigSchema } from "@agentkit/core";

export const NutritionTimingConfigSchema = BaseAgentConfigSchema.extend({
  mealsPerDay: z.number().min(1).max(8).default(3),
  fastingWindowHours: z.number().min(0).max(23).default(16),
  preferredFirstMeal: z.string().default("08:00"),
});

export type NutritionTimingConfig = z.infer<typeof NutritionTimingConfigSchema>;
