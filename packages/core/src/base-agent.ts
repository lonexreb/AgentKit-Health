import type { BaseAgentConfig, AgentLifecycle } from "./types/agent.js";
import type { LlmProvider } from "./types/llm.js";
import { SpikeMcpClient, type DateRange } from "./spike-mcp-client.js";
import { createLlmProvider } from "./llm-provider.js";

export abstract class BaseAgent<
  TConfig extends BaseAgentConfig,
  TSenseData,
  TDecision,
  TAction = void,
> implements AgentLifecycle<TSenseData, TDecision, TAction>
{
  protected spike: SpikeMcpClient;
  protected llm: LlmProvider;
  protected config: TConfig;

  constructor(config: TConfig) {
    this.config = config;
    this.spike = new SpikeMcpClient(config.spikeMcpUrl);
    this.llm = createLlmProvider(config.llmProvider ?? "claude", config.llmApiKey);
  }

  abstract sense(): Promise<TSenseData>;
  abstract think(data: TSenseData): Promise<TDecision>;
  abstract act(decision: TDecision): Promise<TAction>;

  async run(): Promise<TAction> {
    const data = await this.sense();
    const decision = await this.think(data);
    return this.act(decision);
  }

  protected dateRange(daysBack: number): DateRange {
    const end = new Date();
    const start = new Date();
    start.setDate(start.getDate() - daysBack);
    return {
      start: start.toISOString().split("T")[0],
      end: end.toISOString().split("T")[0],
    };
  }
}
