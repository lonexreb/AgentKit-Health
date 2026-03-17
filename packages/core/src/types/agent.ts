import { z } from "zod";

export const BaseAgentConfigSchema = z.object({
  spikeMcpUrl: z.string().url(),
  llmApiKey: z.string(),
  llmProvider: z
    .enum(["claude", "openai", "gemini"])
    .default("claude"),
  userId: z.string(),
  triggers: z.object({
    schedule: z.string(),
  }),
});

export type BaseAgentConfig = z.infer<typeof BaseAgentConfigSchema>;

export interface AgentLifecycle<TSenseData, TDecision, TAction = void> {
  sense(): Promise<TSenseData>;
  think(data: TSenseData): Promise<TDecision>;
  act(decision: TDecision): Promise<TAction>;
  run(): Promise<TAction>;
}

export interface AgentMeta {
  id: string;
  name: string;
  slug: string;
  description: string;
  category:
    | "sleep"
    | "stress"
    | "fitness"
    | "nutrition"
    | "productivity"
    | "recovery";
  price: number;
  dataRequirements: string[];
}
