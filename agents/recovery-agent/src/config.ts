import { z } from "zod";
import { BaseAgentConfigSchema } from "@agentkit/core";

export const RecoveryAgentConfigSchema = BaseAgentConfigSchema.extend({
  sportType: z.string(),
  maxStrain: z.number().positive().default(15),
  recoveryThreshold: z.number().min(0).max(100).default(60),
});

export type RecoveryAgentConfig = z.infer<typeof RecoveryAgentConfigSchema>;
