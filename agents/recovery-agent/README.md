# @agentkit/recovery-agent

Recovery Agent for AgentKit Health.

Designed for athletes. Analyzes strain, HRV recovery, and sleep quality to dynamically adjust training plans and prevent overtraining.

## Data Requirements

- **activity** — activity summaries including strain scores
- **hrv** — HRV readings for recovery tracking
- **sleep** — sleep sessions for recovery quality
- **heart_rate** — heart rate data for exertion analysis

## Configuration

| Option | Default | Description |
|---|---|---|
| `sportType` | *(required)* | Primary sport (e.g., "running", "cycling") |
| `maxStrain` | `15` | Maximum acceptable daily strain score |
| `recoveryThreshold` | `60` | Recovery score below which to reduce intensity |

## Status

Coming soon. Use the `sleep-coach` agent as a working reference.
