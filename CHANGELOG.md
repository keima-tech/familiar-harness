# Changelog

## v0.1.5 (2026-12-22)

- **Fixed HTTP 400 “Function names must use 1 to 64 letters, digits,
  underscores, or hyphens.”** Tool names are now normalized for the provider
  wire (`ui.screenshot` → `ui_screenshot`) and mapped back to internal names on
  returned tool calls, for both OpenAI-compatible and Anthropic providers. Long
  or dotted MCP tool names are handled the same way.
- **Model picker hides unavailable models.** Providers that fail, time out or
  return no models no longer stay in the list with error notes; only available
  groups are shown. If nothing is available the picker shows one empty state
  with a retry button, and the refresh button still reloads all providers.

## v0.1.4 (2026-12-21)

- **Choose the default provider in the UI.** Settings → Providers can edit a
  provider's endpoint, default model and API key, then save it or save it and
  make it the default for new sessions. Previously the default provider could
  only be changed by editing `config.yaml`.
- **Saved API keys no longer need re-entering.** Reopening a configured
  provider and fetching its model list or saving works with the API key field
  blank; check **remove stored key** to stop using it. Keys remain masked and
  are never sent back to the browser.
- **Clearer model picker and chat errors.** The picker keeps each provider
  group visible while loading and shows a per-provider error with retry; a
  refresh button reloads all groups. It marks the current session's model and
  each provider's default model, and lists only real models returned by the
  endpoint. Failed sends keep your message in the transcript, restore the text
  and attachments to the input box, and show one error with provider/model
  context.

## v0.1.3 (2026-12-11)

- The agent can now capture the Familiar desktop window while working on UI
  tasks, then view the PNG as a thumbnail in the transcript. Several captures
  share the same ◀ ▶ gallery. This works only in the local desktop app; browser
  or SSH-only sessions get a clear error instead.

## v0.1.2 (2026-12-11)

- Your own messages now have a copy button, and newly sent messages float in
  gently instead of appearing instantly.
- The image viewer supports ◀ ▶ buttons and arrow keys when several images are
  attached.
- The model picker lists only providers that actually answered with models;
  unreachable endpoints no longer leave empty groups behind.

## v0.1.1 (2026-12-06)

- **Faster first reply in idle sessions.** Waiting on MCP discovery is capped,
  context-summary work is cached and reported in the transcript, and model
  context windows are warmed up front — so a long-running session no longer
  goes quiet before the first token.
- **More reliable live updates.** The web UI now heartbeats its event stream
  and reconnects with backoff, resynchronizing from the server so a completed
  reply is never left unseen.
- **Background maintenance no longer competes** with an active turn for model
  time.
- **Release tooling** keeps only the newest artifact set on the internal mirror
  while the public release history retains every version.

## v0.1.0 (2026-11-27)

- **Three frontends, one core.** Terminal UI, web UI (`familiar serve`) and an
  Electron desktop app (deb / AppImage / Windows NSIS) all share the same agent
  engine, sessions and settings.
- **Skills and Connectors settings.** The old “Extensions” section was replaced
  by independent **Skills** and **Connectors** sections. Connectors separates
  framed **Servers** (MCP / LSP) from **External services**.
- **MCP / LSP servers in the GUI.** Add, edit, delete and reconnect servers from
  Connectors without editing `config.yaml` by hand.
- **Web search.** Works out of the box with DuckDuckGo. A dedicated **Web search**
  settings section lets you point it at your own SearXNG instance.
- **MEMORY.md.** Keep decisions and premises in `~/.familiar/MEMORY.md` (all
  sessions) or `<cwd>/.familiar/MEMORY.md` (one project). Both are loaded into
  every turn and are never rewritten by the agent.
- **ZIP attachments.** Attach a `.zip`; the agent can list and read text files
  inside it without extracting it or installing `unzip`.
- **Official service names.** Connector titles keep their real casing
  (GitHub, GitLab, Jira, Microsoft Teams …).
- **Safer defaults.** Non-loopback binds require an authentication token;
  privileged settings/RPC changes are restricted; `/healthz` no longer exposes
  private paths; web fetches are checked against private IP ranges.
- **Illustrated user guide.** A screenshot-based guide in English and Japanese,
  linked from both READMEs.
