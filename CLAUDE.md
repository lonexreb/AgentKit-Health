# CLAUDE.md — AgentKit Health: Pre-Built Health Agent Templates

## Project Overview
Marketplace of pre-built AI agent templates for health workflows. Developers deploy in minutes — Sleep Coach Agent, Burnout Detector, Circadian Scheduler, Recovery Agent, Jet Lag Agent, and more. Each agent is a self-contained module with Spike MCP integration.

## Tech Stack
- **Agent Framework:** LangGraph (Python) or Vercel AI SDK (TypeScript)
- **Health Data:** Spike MCP (500+ devices, LLM-ready)
- **LLM:** Claude API (default) — swappable to GPT/Gemini
- **Marketplace Frontend:** Next.js + Tailwind + shadcn/ui
- **Database:** Supabase
- **Packaging:** Docker containers (self-hosted) or npm packages (embedded)
- **Payments:** Stripe (individual agents $29-99, bundle $199 or $29/mo)

## Agent Templates
```
agents/
├── sleep-coach/           # Monitors sleep → generates nightly protocol → morning debrief
│   ├── agent.ts           # Agent logic
│   ├── prompts.ts         # Claude system prompts
│   ├── config.ts          # Default thresholds
│   └── README.md
├── burnout-detector/      # Tracks work hours + HRV + sleep debt → alerts before burnout
├── circadian-scheduler/   # Reads energy curve → auto-schedules tasks in optimal windows
├── nutrition-timing/      # Monitors meals + circadian rhythm → optimal eating windows
├── recovery-agent/        # For athletes — strain/recovery → adjusts training plan
├── jetlag-agent/          # Detects timezone change → multi-day adaptation protocol
├── meeting-optimizer/     # Reads team HRV/energy → finds when everyone peaks
└── supplement-timing/     # Based on biomarkers + sleep → supplement recommendations
```

## Agent Template Structure
```typescript
// agents/sleep-coach/agent.ts
export interface AgentConfig {
  spikeMcpUrl: string;
  claudeApiKey: string;
  userId: string;
  triggers: { schedule: string }; // cron expression
  thresholds: {
    minSleepHours: number;
    maxSleepDebt: number;
    targetBedtime: string;
  };
}

export class SleepCoachAgent {
  constructor(config: AgentConfig) {}
  async sense(): Promise<SleepData> { /* fetch from Spike MCP */ }
  async think(data: SleepData): Promise<Protocol> { /* Claude reasoning */ }
  async act(protocol: Protocol): Promise<void> { /* send notification, update calendar */ }
  async run(): Promise<void> { await this.act(await this.think(await this.sense())); }
}
```

## Setup
1. `npm install @agentkit/sleep-coach` (or clone from GitHub)
2. Set env vars: `SPIKE_MCP_URL`, `ANTHROPIC_API_KEY`
3. `const agent = new SleepCoachAgent(config); agent.run();`
4. For marketplace: `npx create-next-app marketplace`, connect Stripe for purchases
