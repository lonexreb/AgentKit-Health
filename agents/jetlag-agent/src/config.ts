import { z } from "zod";
import { BaseAgentConfigSchema } from "@agentkit/core";

export const JetlagAgentConfigSchema = BaseAgentConfigSchema.extend({
  originTimezone: z.string(),
  destinationTimezone: z.string(),
  travelDate: z.string(),
});

export type JetlagAgentConfig = z.infer<typeof JetlagAgentConfigSchema>;
