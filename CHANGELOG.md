# Changelog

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
