import type { LlmMessage, SleepSession } from "@agentkit/core";
import type { SleepSenseData } from "./agent.js";

const SYSTEM_PROMPT = `You are an expert sleep coach AI with deep knowledge of sleep science, circadian biology, and evidence-based sleep optimization. You analyze biometric sleep data from wearable devices and provide personalized, actionable recommendations.

Key principles:
- Base all analysis on the provided biometric data, never fabricate numbers.
- Consider sleep architecture (deep, REM, light, awake) not just total duration.
- Track trends over multiple nights rather than reacting to a single bad night.
- Account for sleep debt accumulation and its compounding effects.
- Provide specific, time-bound recommendations (e.g., "dim lights by 21:30").
- Prioritize the highest-impact changes first.
- Be encouraging but honest about areas needing improvement.`;

export function buildAnalysisPrompt(data: SleepSenseData): LlmMessage[] {
  const sessionsTable = data.sessions
    .map(
      (s) =>
        `${s.date}: ${(s.totalMinutes / 60).toFixed(1)}h total | ` +
        `Deep ${s.deepMinutes}m (${((s.deepMinutes / s.totalMinutes) * 100).toFixed(0)}%) | ` +
        `REM ${s.remMinutes}m (${((s.remMinutes / s.totalMinutes) * 100).toFixed(0)}%) | ` +
        `Light ${s.lightMinutes}m | Awake ${s.awakeMinutes}m | ` +
        `Efficiency ${(s.efficiency * 100).toFixed(0)}% | ` +
        `Bed ${s.bedtime} Wake ${s.wakeTime} | ` +
        `HR ${s.heartRateAvg} bpm | HRV ${s.hrvAvg} ms`
    )
    .join("\n");

  return [
    { role: "system", content: SYSTEM_PROMPT },
    {
      role: "user",
      content: `Analyze the following 7-day sleep data and provide a structured assessment.

## Sleep Sessions (last 7 nights)
${sessionsTable}

## Computed Metrics
- Average sleep: ${data.avgSleepHours.toFixed(1)} hours/night
- Sleep debt: ${data.sleepDebt.toFixed(1)} hours (accumulated deficit vs ${data.targetSleepHours}h target)
- Bedtime consistency score: ${(data.consistencyScore * 100).toFixed(0)}% (100% = same time every night)
- Average deep sleep: ${data.avgDeepPct.toFixed(0)}%
- Average REM sleep: ${data.avgRemPct.toFixed(0)}%
- Average HRV: ${data.avgHrv.toFixed(0)} ms
- HRV trend: ${data.hrvTrend}

## Analysis Instructions
Provide your analysis as JSON with this structure:
{
  "overallScore": <number 0-100>,
  "summary": "<2-3 sentence overview>",
  "strengths": ["<strength 1>", ...],
  "concerns": ["<concern 1>", ...],
  "sleepDebtSeverity": "none" | "mild" | "moderate" | "severe",
  "architectureQuality": "poor" | "fair" | "good" | "excellent",
  "consistencyRating": "poor" | "fair" | "good" | "excellent",
  "hrvAssessment": "<brief HRV interpretation>"
}

Return ONLY the JSON object, no other text.`,
    },
  ];
}

export function buildProtocolPrompt(
  data: SleepSenseData,
  analysisJson: string
): LlmMessage[] {
  return [
    { role: "system", content: SYSTEM_PROMPT },
    {
      role: "user",
      content: `Based on the following sleep analysis, generate a personalized sleep optimization protocol.

## Analysis
${analysisJson}

## Current Schedule
- Target bedtime: ${data.targetBedtime}
- Target wake time: ${data.targetWakeTime}
- Average actual bedtime: ${data.avgBedtime}
- Average actual wake time: ${data.avgWakeTime}

## Protocol Instructions
Generate a protocol as JSON with this structure:
{
  "eveningRoutine": {
    "startTime": "<HH:MM when wind-down should begin>",
    "steps": [
      { "time": "<HH:MM>", "action": "<specific instruction>" }
    ]
  },
  "morningRoutine": {
    "wakeTime": "<HH:MM>",
    "steps": [
      { "time": "<HH:MM>", "action": "<specific instruction>" }
    ]
  },
  "recommendations": [
    {
      "category": "timing" | "environment" | "nutrition" | "exercise" | "light" | "supplements" | "habits",
      "priority": "high" | "medium" | "low",
      "title": "<short title>",
      "description": "<actionable description>",
      "expectedImpact": "<what improvement to expect>"
    }
  ],
  "weeklyGoals": ["<goal 1>", ...],
  "sleepDebtRecoveryPlan": "<specific plan if debt > 0, otherwise null>"
}

Return ONLY the JSON object, no other text.`,
    },
  ];
}
