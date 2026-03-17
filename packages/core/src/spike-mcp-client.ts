import type {
  SleepSession,
  HrvReading,
  ActivitySummary,
  HeartRateReading,
  BodyComposition,
} from "./types/health-data.js";
import type { SpikeMcpRequest, SpikeMcpResponse } from "./types/spike-mcp.js";

export interface DateRange {
  start: string;
  end: string;
}

export class SpikeMcpError extends Error {
  constructor(
    message: string,
    public statusCode?: number
  ) {
    super(message);
    this.name = "SpikeMcpError";
  }
}

export class SpikeMcpClient {
  constructor(private baseUrl: string) {}

  async getSleep(
    userId: string,
    dateRange: DateRange
  ): Promise<SleepSession[]> {
    const res = await this.query<SleepSession[]>({
      method: "getSleep",
      params: { userId, dataType: "sleep", dateRange },
    });
    return res.data;
  }

  async getHrv(userId: string, dateRange: DateRange): Promise<HrvReading[]> {
    const res = await this.query<HrvReading[]>({
      method: "getHrv",
      params: { userId, dataType: "hrv", dateRange },
    });
    return res.data;
  }

  async getActivity(
    userId: string,
    dateRange: DateRange
  ): Promise<ActivitySummary[]> {
    const res = await this.query<ActivitySummary[]>({
      method: "getActivity",
      params: { userId, dataType: "activity", dateRange },
    });
    return res.data;
  }

  async getHeartRate(
    userId: string,
    dateRange: DateRange
  ): Promise<HeartRateReading[]> {
    const res = await this.query<HeartRateReading[]>({
      method: "getHeartRate",
      params: { userId, dataType: "heart_rate", dateRange },
    });
    return res.data;
  }

  async getBodyComposition(
    userId: string,
    dateRange: DateRange
  ): Promise<BodyComposition[]> {
    const res = await this.query<BodyComposition[]>({
      method: "getBodyComposition",
      params: { userId, dataType: "body_composition", dateRange },
    });
    return res.data;
  }

  async query<T>(request: SpikeMcpRequest): Promise<SpikeMcpResponse<T>> {
    let lastError: Error | undefined;

    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const response = await fetch(`${this.baseUrl}/mcp`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(request),
        });

        if (!response.ok) {
          throw new SpikeMcpError(
            `Spike MCP error: ${response.statusText}`,
            response.status
          );
        }

        return (await response.json()) as SpikeMcpResponse<T>;
      } catch (error) {
        lastError = error as Error;
        if (attempt < 2) {
          await new Promise((r) => setTimeout(r, 1000 * 2 ** attempt));
        }
      }
    }

    throw lastError;
  }
}
