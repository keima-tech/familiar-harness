/**
 * Provider-safe tool names.
 *
 * OpenAI-compatible servers (and Anthropic) only accept function names made of
 * `[A-Za-z0-9_-]`, 1–64 characters. Some of our canonical tool names contain
 * dots (`ui.screenshot`) and MCP servers can contribute names with dots,
 * slashes or very long segments. Providers reject the whole request with
 * HTTP 400 when one advertised name is invalid, so every name that crosses the
 * wire is sanitized here and mapped back to the canonical name on the way in.
 */

const MAX_TOOL_NAME = 64;

/** Rewrite one name into the provider alphabet (no collision handling). */
export function toWireToolName(name: string): string {
  let wire = name.replace(/[^A-Za-z0-9_-]/g, "_");
  if (wire.length > MAX_TOOL_NAME) wire = wire.slice(0, MAX_TOOL_NAME);
  if (wire === "") wire = "tool";
  return wire;
}

export interface ToolNameMap {
  /** canonical (internal) → provider wire name */
  toWire(name: string): string;
  /** provider wire name → canonical (internal) name */
  toCanonical(name: string): string;
}

/**
 * Build a stable two-way map for the tools advertised in one request.
 * Collisions (e.g. `ui.screenshot` next to a literal `ui_screenshot`) are
 * resolved deterministically by sorted canonical name with a `_2`, `_3`…
 * suffix, so history re-sent in a later request keeps the same wire names.
 */
export function buildToolNameMap(canonicalNames: Iterable<string>): ToolNameMap {
  const toWire = new Map<string, string>();
  const toCanonical = new Map<string, string>();
  const names = [...new Set(canonicalNames)].sort();
  for (const name of names) {
    const base = toWireToolName(name);
    let wire = base;
    let n = 2;
    while (toCanonical.has(wire) && toCanonical.get(wire) !== name) {
      const suffix = `_${n}`;
      wire = base.slice(0, MAX_TOOL_NAME - suffix.length) + suffix;
      n += 1;
    }
    toWire.set(name, wire);
    toCanonical.set(wire, name);
  }
  return {
    toWire(name: string): string {
      return toWire.get(name) ?? toWireToolName(name);
    },
    toCanonical(name: string): string {
      return toCanonical.get(name) ?? name;
    },
  };
}
