import { generateText } from "ai";
import { createAnthropic } from "@ai-sdk/anthropic";
import type { LlmProvider, LlmMessage, LlmCompletionOptions } from "./types/llm.js";

export function createLlmProvider(
  provider: "claude" | "openai" | "gemini",
  apiKey: string
): LlmProvider {
  if (provider !== "claude") {
    throw new Error(
      `Provider "${provider}" not yet implemented. Use "claude" as default.`
    );
  }

  const anthropic = createAnthropic({ apiKey });

  return {
    async complete(
      messages: LlmMessage[],
      options?: LlmCompletionOptions
    ): Promise<string> {
      const { text } = await generateText({
        model: anthropic("claude-sonnet-4-6") as any,
        messages: messages.map((m) => ({
          role: m.role as "system" | "user" | "assistant",
          content: m.content,
        })),
        temperature: options?.temperature ?? 0.3,
        maxTokens: options?.maxTokens ?? 4096,
      });

      return text;
    },
  };
}
