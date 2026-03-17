import type { AgentMeta } from "@agentkit/core";

export const agents: AgentMeta[] = [
  {
    id: "sleep-coach",
    name: "Sleep Coach",
    slug: "sleep-coach",
    description:
      "Monitors your sleep patterns, generates a nightly wind-down protocol, and delivers a personalized morning debrief. Tracks sleep debt over time and adjusts recommendations based on your circadian rhythm.",
    category: "sleep",
    price: 49,
    dataRequirements: [
      "Sleep duration",
      "Sleep stages (REM, deep, light)",
      "Heart rate (overnight)",
      "HRV",
      "Bedtime & wake time",
    ],
  },
  {
    id: "burnout-detector",
    name: "Burnout Detector",
    slug: "burnout-detector",
    description:
      "Correlates work hours, HRV trends, and accumulated sleep debt to detect early signs of burnout. Sends proactive alerts with actionable recovery suggestions before you hit the wall.",
    category: "stress",
    price: 59,
    dataRequirements: [
      "HRV",
      "Resting heart rate",
      "Sleep debt",
      "Activity levels",
      "Screen time",
    ],
  },
  {
    id: "circadian-scheduler",
    name: "Circadian Scheduler",
    slug: "circadian-scheduler",
    description:
      "Reads your personal energy curve from wearable data and automatically schedules deep work, meetings, and breaks in your optimal performance windows.",
    category: "productivity",
    price: 49,
    dataRequirements: [
      "Heart rate variability",
      "Activity patterns",
      "Sleep timing",
      "Body temperature",
    ],
  },
  {
    id: "nutrition-timing",
    name: "Nutrition Timing",
    slug: "nutrition-timing",
    description:
      "Monitors meal timing alongside your circadian rhythm and glucose data to recommend optimal eating windows. Helps align nutrition with your body's metabolic peaks.",
    category: "nutrition",
    price: 39,
    dataRequirements: [
      "Meal logs",
      "Glucose (CGM)",
      "Sleep timing",
      "Activity data",
    ],
  },
  {
    id: "recovery-agent",
    name: "Recovery Agent",
    slug: "recovery-agent",
    description:
      "Built for athletes. Analyzes strain, recovery scores, and training load to dynamically adjust your training plan. Prevents overtraining and optimizes rest days.",
    category: "recovery",
    price: 69,
    dataRequirements: [
      "Training load",
      "HRV",
      "Resting heart rate",
      "Sleep quality",
      "Strain score",
      "SpO2",
    ],
  },
  {
    id: "jetlag-agent",
    name: "Jet Lag Agent",
    slug: "jetlag-agent",
    description:
      "Detects timezone changes from your device and generates a multi-day adaptation protocol including light exposure timing, meal scheduling, and sleep adjustments.",
    category: "sleep",
    price: 29,
    dataRequirements: [
      "Location / timezone",
      "Sleep timing",
      "Light exposure",
      "Activity data",
    ],
  },
  {
    id: "meeting-optimizer",
    name: "Meeting Optimizer",
    slug: "meeting-optimizer",
    description:
      "Reads aggregated team HRV and energy data to find windows when everyone is at peak cognitive performance. Eliminates low-energy meetings and boosts team output.",
    category: "productivity",
    price: 79,
    dataRequirements: [
      "Team HRV (aggregated)",
      "Calendar data",
      "Sleep scores",
      "Activity patterns",
    ],
  },
  {
    id: "supplement-timing",
    name: "Supplement Timing",
    slug: "supplement-timing",
    description:
      "Analyzes your biomarkers and sleep data to recommend when to take supplements for maximum absorption and efficacy. Adjusts timing based on your daily rhythm.",
    category: "nutrition",
    price: 39,
    dataRequirements: [
      "Blood biomarkers",
      "Sleep timing",
      "Meal timing",
      "Activity data",
    ],
  },
];

export function getAgentBySlug(slug: string): AgentMeta | undefined {
  return agents.find((a) => a.slug === slug);
}

export function getAgentsByCategory(category: string): AgentMeta[] {
  if (category === "all") return agents;
  return agents.filter((a) => a.category === category);
}

export const categories = [
  { value: "all", label: "All Agents" },
  { value: "sleep", label: "Sleep" },
  { value: "stress", label: "Stress" },
  { value: "fitness", label: "Fitness" },
  { value: "nutrition", label: "Nutrition" },
  { value: "productivity", label: "Productivity" },
  { value: "recovery", label: "Recovery" },
] as const;
