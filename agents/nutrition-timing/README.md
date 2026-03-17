# @agentkit/nutrition-timing

Nutrition Timing agent for AgentKit Health.

Monitors activity levels, sleep timing, and circadian phase to determine optimal eating and fasting windows.

## Data Requirements

- **activity** — activity summaries for metabolic load estimation
- **sleep** — sleep sessions for circadian phase detection

## Configuration

| Option | Default | Description |
|---|---|---|
| `mealsPerDay` | `3` | Number of meals to schedule |
| `fastingWindowHours` | `16` | Desired fasting window length (hours) |
| `preferredFirstMeal` | `"08:00"` | Preferred time for first meal |

## Status

Coming soon. Use the `sleep-coach` agent as a working reference.
