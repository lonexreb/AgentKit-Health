# @agentkit/sleep-coach

AI sleep coach agent that analyzes 7-day sleep data from your wearable and generates personalized sleep optimization protocols.

## Features

- **Sleep Debt Tracking** - Calculates accumulated sleep deficit against your target
- **Architecture Analysis** - Evaluates deep sleep, REM, and light sleep percentages
- **Consistency Scoring** - Measures bedtime/wake time regularity
- **HRV Trend Detection** - Identifies improving, stable, or declining HRV patterns
- **Personalized Protocols** - Evening wind-down and morning routines with specific times
- **Prioritized Recommendations** - Actionable advice across timing, environment, nutrition, exercise, light, supplements, and habits

## Installation

```bash
npm install @agentkit/sleep-coach
```

## Quick Start

```typescript
import { SleepCoachAgent } from "@agentkit/sleep-coach";

const agent = new SleepCoachAgent({
  spikeMcpUrl: process.env.SPIKE_MCP_URL!,
  llmApiKey: process.env.ANTHROPIC_API_KEY!,
  llmProvider: "claude",
  userId: "user_123",
  triggers: { schedule: "0 8 * * *" }, // every morning at 8am
  thresholds: {
    minSleepHours: 7,
    maxSleepDebt: 5,
    targetBedtime: "23:00",
    targetWakeTime: "07:00",
    minDeepSleepPct: 15,
    minRemPct: 20,
  },
});

await agent.run();
```

## Configuration

All threshold fields are optional and have sensible defaults:

| Field | Default | Description |
|-------|---------|-------------|
| `minSleepHours` | 7 | Target hours of sleep per night |
| `maxSleepDebt` | 5 | Alert threshold for accumulated sleep debt (hours) |
| `targetBedtime` | "23:00" | Ideal bedtime |
| `targetWakeTime` | "07:00" | Ideal wake time |
| `minDeepSleepPct` | 15 | Minimum acceptable deep sleep percentage |
| `minRemPct` | 20 | Minimum acceptable REM sleep percentage |

## How It Works

The agent follows a **Sense-Think-Act** loop:

1. **Sense** - Fetches 7 days of sleep sessions from Spike MCP, computes sleep debt, architecture averages, bedtime consistency, and HRV trends.
2. **Think** - Sends data to Claude in two LLM calls: first for analysis/scoring, then for protocol generation based on the analysis.
3. **Act** - Logs the complete sleep report including analysis, routines, and recommendations.

## Agent Lifecycle

```
sense() -> SleepSenseData    Fetch + compute metrics
think() -> SleepProtocol     LLM analysis + protocol
act()   -> void              Output the report
run()   -> void              Full sense-think-act cycle
```

## Extending

Override `act()` to customize output delivery (e.g., send via email, push notification, or write to a database):

```typescript
class MySleepCoach extends SleepCoachAgent {
  async act(protocol: SleepProtocol): Promise<void> {
    await sendPushNotification(protocol.analysis.summary);
    await saveToDatabase(protocol);
  }
}
```

## Data Requirements

- Sleep data from any Spike-supported wearable (Oura, Whoop, Apple Watch, Fitbit, Garmin, etc.)
- Minimum 1 night of data required; 7 nights recommended for accurate analysis

## License

MIT
