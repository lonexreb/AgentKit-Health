# @agentkit/circadian-scheduler

Circadian Scheduler agent for AgentKit Health.

Reads your energy curve from HRV and heart rate data, combined with sleep timing, to auto-schedule tasks in optimal windows throughout the day.

## Data Requirements

- **hrv** — HRV readings for energy curve modeling
- **heart_rate** — heart rate data for alertness estimation
- **sleep** — sleep sessions for circadian phase detection

## Configuration

| Option | Default | Description |
|---|---|---|
| `workStartHour` | `9` | Start of work window (0-23) |
| `workEndHour` | `17` | End of work window (0-23) |
| `taskCategories` | `[]` | List of task types to schedule |

## Status

Coming soon. Use the `sleep-coach` agent as a working reference.
