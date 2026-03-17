import { z } from "zod";
import { BaseAgentConfigSchema } from "@agentkit/core";

export const MeetingOptimizerConfigSchema = BaseAgentConfigSchema.extend({
  teamMemberIds: z.array(z.string()),
  meetingDurationMinutes: z.number().min(5).default(30),
  preferredWindow: z.object({
    startHour: z.number().min(0).max(23).default(9),
    endHour: z.number().min(0).max(23).default(17),
  }).default({ startHour: 9, endHour: 17 }),
});

export type MeetingOptimizerConfig = z.infer<typeof MeetingOptimizerConfigSchema>;
