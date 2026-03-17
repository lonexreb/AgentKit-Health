import { z } from "zod";
import { BaseAgentConfigSchema } from "@agentkit/core";

export const SupplementTimingConfigSchema = BaseAgentConfigSchema.extend({
  currentSupplements: z.array(
    z.object({
      name: z.string(),
      dosage: z.string(),
    }),
  ).default([]),
  healthGoals: z.array(z.string()).default([]),
});

export type SupplementTimingConfig = z.infer<typeof SupplementTimingConfigSchema>;
