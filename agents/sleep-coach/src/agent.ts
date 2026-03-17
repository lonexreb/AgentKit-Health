import { BaseAgent } from "@agentkit/core";
import type { SleepSession } from "@agentkit/core";
import { SleepCoachConfigSchema, type SleepCoachConfig } from "./config.js";
import { buildAnalysisPrompt, buildProtocolPrompt } from "./prompts.js";

// ---------------------------------------------------------------------------
// Interfaces
// ---------------------------------------------------------------------------

export interface SleepSenseData {
  sessions: SleepSession[];
  avgSleepHours: number;
  sleepDebt: number;
  targetSleepHours: number;
  consistencyScore: number;
  avgDeepPct: number;
  avgRemPct: number;
  avgHrv: number;
  hrvTrend: "improving" | "stable" | "declining";
  avgBedtime: string;
  avgWakeTime: string;
  targetBedtime: string;
  targetWakeTime: string;
}

export interface Recommendation {
  category:
    | "timing"
    | "environment"
    | "nutrition"
    | "exercise"
    | "light"
    | "supplements"
    | "habits";
  priority: "high" | "medium" | "low";
  title: string;
  description: string;
  expectedImpact: string;
}

export interface SleepProtocol {
  analysis: {
    overallScore: number;
    summary: string;
    strengths: string[];
    concerns: string[];
    sleepDebtSeverity: "none" | "mild" | "moderate" | "severe";
    architectureQuality: "poor" | "fair" | "good" | "excellent";
    consistencyRating: "poor" | "fair" | "good" | "excellent";
    hrvAssessment: string;
  };
  eveningRoutine: {
    startTime: string;
    steps: { time: string; action: string }[];
  };
  morningRoutine: {
    wakeTime: string;
    steps: { time: string; action: string }[];
  };
  recommendations: Recommendation[];
  weeklyGoals: string[];
  sleepDebtRecoveryPlan: string | null;
}

// ---------------------------------------------------------------------------
// Agent metadata
// ---------------------------------------------------------------------------

export const SLEEP_COACH_META = {
  id: "sleep-coach",
  name: "Sleep Coach Agent",
  slug: "sleep-coach",
  description:
    "Monitors your nightly sleep data, calculates sleep debt and consistency, " +
    "then generates a personalized evening/morning protocol with actionable recommendations.",
  category: "sleep" as const,
  price: 29,
  dataRequirements: ["sleep"],
};

// ---------------------------------------------------------------------------
// Agent implementation
// ---------------------------------------------------------------------------

export class SleepCoachAgent extends BaseAgent<
  SleepCoachConfig,
  SleepSenseData,
  SleepProtocol
> {
  constructor(config: SleepCoachConfig) {
    const parsed = SleepCoachConfigSchema.parse(config);
    super(parsed);
  }

  // ---- Sense ---------------------------------------------------------------

  async sense(): Promise<SleepSenseData> {
    const range = this.dateRange(7);
    const sessions = await this.spike.getSleep(this.config.userId, range);

    if (sessions.length === 0) {
      throw new Error(
        "No sleep data available for the last 7 days. " +
          "Ensure your wearable is synced via Spike."
      );
    }

    const targetHours = this.config.thresholds.minSleepHours;

    // Averages
    const avgMinutes =
      sessions.reduce((sum, s) => sum + s.totalMinutes, 0) / sessions.length;
    const avgSleepHours = avgMinutes / 60;

    // Sleep debt: accumulated hours below target over the window
    const sleepDebt = sessions.reduce((debt, s) => {
      const deficit = targetHours - s.totalMinutes / 60;
      return debt + Math.max(0, deficit);
    }, 0);

    // Architecture percentages
    const avgDeepPct =
      sessions.reduce(
        (sum, s) => sum + (s.deepMinutes / s.totalMinutes) * 100,
        0
      ) / sessions.length;

    const avgRemPct =
      sessions.reduce(
        (sum, s) => sum + (s.remMinutes / s.totalMinutes) * 100,
        0
      ) / sessions.length;

    // HRV
    const avgHrv =
      sessions.reduce((sum, s) => sum + s.hrvAvg, 0) / sessions.length;

    const hrvTrend = this.computeHrvTrend(sessions);

    // Bedtime consistency: standard deviation of bedtime in minutes
    const consistencyScore = this.computeConsistency(sessions);

    // Average bedtime / wake time
    const avgBedtime = this.averageTime(sessions.map((s) => s.bedtime));
    const avgWakeTime = this.averageTime(sessions.map((s) => s.wakeTime));

    return {
      sessions,
      avgSleepHours,
      sleepDebt,
      targetSleepHours: targetHours,
      consistencyScore,
      avgDeepPct,
      avgRemPct,
      avgHrv,
      hrvTrend,
      avgBedtime,
      avgWakeTime,
      targetBedtime: this.config.thresholds.targetBedtime,
      targetWakeTime: this.config.thresholds.targetWakeTime,
    };
  }

  // ---- Think ---------------------------------------------------------------

  async think(data: SleepSenseData): Promise<SleepProtocol> {
    // Step 1: Generate analysis
    const analysisMessages = buildAnalysisPrompt(data);
    const analysisRaw = await this.llm.complete(analysisMessages, {
      temperature: 0.2,
      maxTokens: 2048,
    });
    const analysis = JSON.parse(analysisRaw);

    // Step 2: Generate protocol based on analysis
    const protocolMessages = buildProtocolPrompt(data, analysisRaw);
    const protocolRaw = await this.llm.complete(protocolMessages, {
      temperature: 0.4,
      maxTokens: 4096,
    });
    const protocol = JSON.parse(protocolRaw);

    return {
      analysis,
      eveningRoutine: protocol.eveningRoutine,
      morningRoutine: protocol.morningRoutine,
      recommendations: protocol.recommendations,
      weeklyGoals: protocol.weeklyGoals,
      sleepDebtRecoveryPlan: protocol.sleepDebtRecoveryPlan ?? null,
    };
  }

  // ---- Act -----------------------------------------------------------------

  async act(protocol: SleepProtocol): Promise<void> {
    console.log("=== Sleep Coach Report ===\n");

    // Analysis summary
    console.log(`Score: ${protocol.analysis.overallScore}/100`);
    console.log(`Summary: ${protocol.analysis.summary}\n`);

    if (protocol.analysis.strengths.length > 0) {
      console.log("Strengths:");
      protocol.analysis.strengths.forEach((s) => console.log(`  + ${s}`));
    }

    if (protocol.analysis.concerns.length > 0) {
      console.log("Concerns:");
      protocol.analysis.concerns.forEach((c) => console.log(`  - ${c}`));
    }

    // Evening routine
    console.log(`\nEvening Routine (start at ${protocol.eveningRoutine.startTime}):`);
    protocol.eveningRoutine.steps.forEach((step) =>
      console.log(`  ${step.time} - ${step.action}`)
    );

    // Morning routine
    console.log(`\nMorning Routine (wake at ${protocol.morningRoutine.wakeTime}):`);
    protocol.morningRoutine.steps.forEach((step) =>
      console.log(`  ${step.time} - ${step.action}`)
    );

    // Top recommendations
    console.log("\nRecommendations:");
    const sorted = [...protocol.recommendations].sort((a, b) => {
      const order = { high: 0, medium: 1, low: 2 };
      return order[a.priority] - order[b.priority];
    });
    sorted.forEach((r) =>
      console.log(
        `  [${r.priority.toUpperCase()}] ${r.title}: ${r.description}`
      )
    );

    // Weekly goals
    if (protocol.weeklyGoals.length > 0) {
      console.log("\nWeekly Goals:");
      protocol.weeklyGoals.forEach((g, i) =>
        console.log(`  ${i + 1}. ${g}`)
      );
    }

    // Sleep debt recovery
    if (protocol.sleepDebtRecoveryPlan) {
      console.log(`\nSleep Debt Recovery: ${protocol.sleepDebtRecoveryPlan}`);
    }

    console.log("\n=== End Report ===");
  }

  // ---- Helpers -------------------------------------------------------------

  private computeHrvTrend(
    sessions: SleepSession[]
  ): "improving" | "stable" | "declining" {
    if (sessions.length < 3) return "stable";

    const sorted = [...sessions].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    const firstHalf = sorted.slice(0, Math.floor(sorted.length / 2));
    const secondHalf = sorted.slice(Math.floor(sorted.length / 2));

    const avgFirst =
      firstHalf.reduce((s, r) => s + r.hrvAvg, 0) / firstHalf.length;
    const avgSecond =
      secondHalf.reduce((s, r) => s + r.hrvAvg, 0) / secondHalf.length;

    const changePct = ((avgSecond - avgFirst) / avgFirst) * 100;

    if (changePct > 5) return "improving";
    if (changePct < -5) return "declining";
    return "stable";
  }

  private computeConsistency(sessions: SleepSession[]): number {
    if (sessions.length < 2) return 1;

    const bedtimeMinutes = sessions.map((s) => this.timeToMinutes(s.bedtime));
    const mean =
      bedtimeMinutes.reduce((a, b) => a + b, 0) / bedtimeMinutes.length;
    const variance =
      bedtimeMinutes.reduce((sum, m) => sum + (m - mean) ** 2, 0) /
      bedtimeMinutes.length;
    const stdDev = Math.sqrt(variance);

    // Map stdDev to 0-1 score: 0 min stdDev = 1.0, 60+ min stdDev = 0.0
    return Math.max(0, Math.min(1, 1 - stdDev / 60));
  }

  private timeToMinutes(time: string): number {
    const [h, m] = time.split(":").map(Number);
    // Normalize so times after midnight (00:00-05:00) are treated as late night
    const adjusted = h < 6 ? h + 24 : h;
    return adjusted * 60 + m;
  }

  private averageTime(times: string[]): string {
    const totalMinutes = times.reduce(
      (sum, t) => sum + this.timeToMinutes(t),
      0
    );
    let avgMin = Math.round(totalMinutes / times.length);
    // Normalize back from 24+ hours
    if (avgMin >= 24 * 60) avgMin -= 24 * 60;
    const hours = Math.floor(avgMin / 60);
    const minutes = avgMin % 60;
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
  }
}
