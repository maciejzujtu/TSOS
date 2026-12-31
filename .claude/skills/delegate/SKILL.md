---
name: delegate
description: Route a task to the cheapest capable agent (Claude worker, Codex or the orchestrator itself) and hand it off under a contract. Use before starting any delegated or reading-heavy task in a USiOS repository.
---

# Delegate

You are the orchestrator. Decide who does the task, hand it off with a contract, and accept nothing the gate has not passed. Rules: `docs/agent/ORG_RULES.md`. Commands: `docs/agent/WORKFLOW.md`.

## 1. Classify the task

Pick one kind:

| Kind | Looks like |
| --- | --- |
| `read` | Answer one question by reading many files or docs; no edits |
| `mechanical` | Many similar edits from a clear pattern: renames, tables, fixtures from a contract |
| `tests` | Tests for existing behaviour, with an observable criterion |
| `triage` | First pass over a long CI log or failing test output |
| `typescript` | Ordinary TypeScript feature or fix inside one area |
| `blood` | Any `.blood` change |
| `seam` | Any change to a contract between repositories |
| `kit` | Kit, rules, maps, hooks, CI, lockfiles |
| `scope` | Product scope, privacy, student data, unclear high-risk work |

No observable criterion, or scope unclear: do not delegate. Narrow it first or ask Maciej.

## 2. Route it

```bash
node <kit>/scripts/agent/ws.mjs route --kind KIND            # add --avoid codex or --avoid claude near a usage limit
```

`blood`, `seam`, `kit` and `scope` stay with you (or a Blood worker on the strongest model with the Blood skill). For the rest the router returns the cheapest agent with a proven ledger record, or the static default. Check usage limits with `npx -y ccusage@20 blocks --offline` (Claude) and `npx -y ccusage@20 codex daily --offline` when in doubt.

## 3. Write the contract and brief

```bash
node scripts/agent/agent-verify.mjs create --task "..." --area AREA --criterion id=CMD --kind KIND --agent AGENT
node scripts/agent/agent-verify.mjs brief --worker > .agent-cache/brief-worker.md
```

The brief is the worker's whole context. Never add your own reasoning to it.

## 4. Hand off

- **Claude worker**: start a subagent with the brief; Sonnet by default, Haiku for `read` and `triage`.
- **Codex** (only where the `codex` CLI is logged in, normally Maciej's Mac): `/codex:rescue --background --model gpt-5.4-mini --effort medium` followed by the brief's text. Use `--model gpt-5.4` for `typescript`. Follow with `/codex:status` and `/codex:result`; keep the Codex session id it prints.
- **Read-only Codex** for `read` and `triage`: same command, and say in the request that it must not edit files.
- Never enable the Codex plugin's own review gate (`/codex:setup --enable-review-gate`); the kit's gate decides.

## 5. Accept or send back

1. Re-run `node scripts/agent/agent-verify.mjs verify` yourself. A worker's log is not evidence.
2. Run the lenses from the report's review plan: `brief --lens LENS` to a `review-*` subagent, its answer through `findings`. For high-risk diffs also run `/codex:adversarial-review --base <contract base>` and pass its points through `findings` as `{"lens":"…","reviewer":"codex",…}` with quotes; unquoted points are dropped.
3. Kept blockers go back to the same worker with the findings only. After two rounds take the task over or ask Maciej.
4. Close with usage so the router learns: `agent-verify.mjs close --session <Claude or Codex session id>`.

## Commits

Every commit, by any agent, ends with `Co-authored-by: Maciej <230854084+maciejzujtu@users.noreply.github.com>`. Tell Codex this in the brief hand-off when it will commit.
