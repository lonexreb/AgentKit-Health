# @agentkit/supplement-timing

Supplement Timing agent for AgentKit Health.

Analyzes sleep data, HRV, and body composition to recommend when to take each supplement for maximum effectiveness.

## Data Requirements

- **sleep** — sleep sessions for circadian timing
- **hrv** — HRV readings for stress and recovery context
- **body_composition** — weight and body fat for dosage considerations

## Configuration

| Option | Default | Description |
|---|---|---|
| `currentSupplements` | `[]` | Array of `{ name, dosage }` for current supplements |
| `healthGoals` | `[]` | Array of health goal strings (e.g., "better sleep", "muscle recovery") |

## Status

Coming soon. Use the `sleep-coach` agent as a working reference.
