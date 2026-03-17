# @agentkit/burnout-detector

Burnout Detector agent for AgentKit Health.

Tracks HRV trends, sleep debt, and activity patterns to identify early signs of burnout and alert before it hits.

## Data Requirements

- **sleep** — sleep sessions for debt tracking
- **hrv** — HRV readings for stress trend analysis
- **activity** — activity summaries for workload patterns

## Configuration

| Option | Default | Description |
|---|---|---|
| `stressThreshold` | `7` | Score (1-10) that triggers a burnout alert |
| `minHrvBaseline` | `40` | Minimum expected HRV baseline (ms) |
| `maxWeeklySleepDebt` | `10` | Maximum acceptable weekly sleep debt (hours) |

## Status

Coming soon. Use the `sleep-coach` agent as a working reference.
