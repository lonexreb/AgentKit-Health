# @agentkit/jetlag-agent

Jet Lag Agent for AgentKit Health.

Detects timezone changes and generates multi-day adaptation protocols with light exposure, sleep timing, and caffeine scheduling.

## Data Requirements

- **sleep** — sleep sessions for current circadian phase
- **activity** — activity summaries for schedule context

## Configuration

| Option | Default | Description |
|---|---|---|
| `originTimezone` | *(required)* | Origin timezone (e.g., "America/New_York") |
| `destinationTimezone` | *(required)* | Destination timezone (e.g., "Europe/London") |
| `travelDate` | *(required)* | Date of travel (ISO 8601) |

## Status

Coming soon. Use the `sleep-coach` agent as a working reference.
