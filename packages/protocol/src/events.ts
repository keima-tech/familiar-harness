import type { ToolCall, Usage } from "./types.js";

/**
 * All events emitted during a turn. Transport-independent:
 * CLI uses the in-process callback, `familiar serve` forwards them over WebSocket.
 */
export type AgentEvent =
  /** `text` is the user instruction that started the turn (duplicate guard) */
  | { type: "turn.start"; turnId: string; text?: string }
  | { type: "step.start"; turnId: string; index: number }
  | { type: "message.start"; messageId: string; role: "assistant" }
  | { type: "text.delta"; messageId: string; text: string }
  /** reasoning ("thinking") stream from providers that emit it (o-series, claude thinking, ...) */
  | { type: "reasoning.delta"; messageId: string; text: string }
  | { type: "message.end"; messageId: string; stopReason?: string; usage?: Usage }
  | { type: "tool.call"; messageId: string; toolCall: ToolCall }
  | {
      type: "tool.result";
      toolCallId: string;
      name: string;
      content: string;
      isError: boolean;
      durationMs: number;
      /** unified-diff text for edit/write results (GUI colored diff) */
      diff?: string;
      /** image attached to a tool result (UI screenshots) */
      image?: { dataBase64: string; mediaType: string; name?: string };
    }
  | { type: "screenshot.request"; requestId: string }
  | {
      type: "screenshot.response";
      requestId: string;
      dataBase64?: string;
      error?: string;
    }
  /**
   * The turn crossed a step window (or was nudged about open TODOs) and keeps
   * going by itself — no 続けて needed. `step`/`ceiling` are step counts.
   */
  | { type: "turn.continuing"; turnId: string; kind: "steps" | "todos"; step: number; ceiling: number }
  /** the step ceiling stopped the turn mid-work; a reply resumes it */
  | { type: "turn.ceiling"; turnId: string; step: number }
  | {
      type: "turn.end";
      turnId: string;
      usage?: Usage;
      /** estimated token composition of the prompt that was sent (chars/4) */
      context?: {
        system: number;
        tools: number;
        history: number;
        toolResults: number;
        total: number;
      };
    }
  | { type: "turn.error"; turnId: string; error: string; recoverable: boolean }
  /** the turn was cancelled (user abort) — normal shutdown, not an error */
  | { type: "turn.aborted"; turnId: string }
  | { type: "compaction"; dropped: number; kept: number; /** M4: true when an aux model wrote the summary note (false / absent = drop guard) */ summarized?: boolean; /** true when forced (reactive overflow guard / manual /compact) rather than the proactive ratio */ forced?: boolean; /** emitted before the aux summary so a slow compaction is visible */ pending?: boolean; /** summary reused from the in-process cache */ cached?: boolean }
  /** M2 dynamic approval (serve mode): broadcast, wait for permission.respond */
  | { type: "permission.request"; requestId: string; tool: string; summary: string; detail?: string }
  | { type: "permission.resolved"; requestId: string; approved: boolean }
  /** M3 self-improvement: staged proposals count after a reviewed turn */
  | { type: "improvement.staged"; memoryCount: number; skillCount: number }
  /** M3: memory entries dropped from the prompt injection due to the char cap */
  | { type: "memory.truncation"; dropped: number }
  /** M5: a cron job finished running its prompt on a dedicated session */
  | { type: "cron.run"; name: string; status: "ok" | "error"; durationMs: number }
  /**
   * Token budget guard: the session or day total crossed its warn threshold
   * (`exceeded` false) or its hard limit (`exceeded` true).
   */
  | {
      type: "budget.warning";
      scope: "session" | "day";
      used: number;
      limit: number;
      ratio: number;
      exceeded: boolean;
    };

export const isTerminalEvent = (e: AgentEvent): boolean =>
  e.type === "turn.end" || e.type === "turn.error" || e.type === "turn.aborted";
