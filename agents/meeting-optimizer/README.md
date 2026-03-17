# @agentkit/meeting-optimizer

Meeting Optimizer agent for AgentKit Health.

Reads team members' HRV and heart rate data to find overlapping high-energy windows and schedule meetings when everyone peaks.

## Data Requirements

- **hrv** — HRV readings for energy curve modeling (per team member)
- **heart_rate** — heart rate data for alertness estimation (per team member)

## Configuration

| Option | Default | Description |
|---|---|---|
| `teamMemberIds` | *(required)* | Array of user IDs for team members |
| `meetingDurationMinutes` | `30` | Duration of the meeting in minutes |
| `preferredWindow` | `{ startHour: 9, endHour: 17 }` | Preferred scheduling window |

## Status

Coming soon. Use the `sleep-coach` agent as a working reference.
