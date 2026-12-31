# Agent workflow reference

Commands and file formats for agents. The rules are in [ORG_RULES.md](ORG_RULES.md). This file is a kit copy: change it only in `autismllc/.github`.

## Roles

| Role | Default model | May edit | Decides |
| --- | --- | --- | --- |
| Orchestrator | Strongest Claude (Opus or Fable) | Seam artifacts; workflow files when a contract names them | Plans, contracts, findings, done |
| Worker | Claude Sonnet, or Codex via the `delegate` skill; Blood: strongest Claude with the Blood skill | Contract `allow` paths only | Nothing |
| Reviewer | Claude Haiku for TypeScript lenses; Sonnet for Blood diffs and `seam` | Nothing (Read, Grep, Glob) | A verdict per lens |
| Researcher | Claude Haiku or Codex, read-only | `.agent-cache/docs/` only | Nothing |

One session working alone holds the roles in turn; the gate and lenses still run.

## Repository map (`docs/agent/map.json`)

```json
{
  "version": 2,
  "repo": "maius",
  "toolchain": { "node": ">=20" },
  "checks": { "test": { "run": "npm test" }, "ios-sim": { "run": "xcodebuild test ...", "host": "mac" } },
  "areas": {
    "api": { "summary": "...", "paths": ["src/api"], "entry": [], "docs": [], "tests": [], "checks": ["test"], "uses": {}, "rules": [], "risk": "high" }
  },
  "lenses": { "boundaries": ["repo-specific focus line"] },
  "seams": {
    "produces": { "engine-api": { "paths": ["contract"] } },
    "consumes": { "tsos-sdk": { "kind": "npm", "package": "@maciejzuj/tsos" } }
  },
  "protect": ["extra protected rule"],
  "alwaysLenses": ["scope"]
}
```

A file-kind consumed seam is `{ "dir": "seams/engine-api", "lock": "seams/engine-api.lock" }`; add `"optional": true` until the first pin. `risk` picks lenses: low → docs; medium → boundaries, tests; high → boundaries, scope, tests, docs. A diff touching a seam path adds `seam`.

## Contract and gate (one repository)

```bash
node scripts/agent/agent-context.mjs [AREA | find TEXT AREA | check]
node scripts/agent/agent-verify.mjs create --task "..." --area AREA [--allow PATH] [--criterion id=CMD] [--mac-criterion id=CMD] [--kind KIND] [--agent AGENT] [--unprotect RULE]
node scripts/agent/agent-verify.mjs verify [--full] [--final] [--json]
node scripts/agent/agent-verify.mjs brief --worker          # self-contained brief for a worker or Codex
node scripts/agent/agent-verify.mjs brief --lens LENS       # boundaries | scope | tests | docs | seam
node scripts/agent/agent-verify.mjs findings < answer.json  # anchors a reviewer's findings
node scripts/agent/agent-verify.mjs close [--session ID]... # ledger row (tokens via ccusage), archive
```

A criterion is a command the gate runs itself and that fails before the change. Prose is not a criterion.

The gate runs, in order: scope; built-in `kit` (copy matches `kit.lock`), `map`, `toolchain`, `seams`; the touched areas' checks; the criteria. It writes `.agent-cache/reports/verify-<id>.json`. Checks with `host: mac` report `pending-mac` off a Mac and the verdict is `pass-pending-mac`. `--final` treats pending Mac checks as failures and requires seam pins on the producer's default branch and published npm versions.

Hooks (`.claude/settings.json`): `PreToolUse` denies credential reads everywhere and writes outside the contract of the repository that owns the file; while a changeset is active it also denies writes to a repository with no active contract. `Stop` runs the gate for every active contract in the session and releases after three identical failures. `SubagentStop` blocks any non-reviewer subagent, `codex:codex-rescue` included, that left edits outside its contract. Clients without hooks run `verify` by hand.

## Changesets (several repositories)

Workspace layout: every checkout side by side, the kit home as `.github/`.

```text
<workspace>/.github  <workspace>/TSOS  <workspace>/Maius  <workspace>/Novum
```

```bash
node .github/scripts/agent/ws.mjs init                      # workspace hooks and CLAUDE.md
node .github/scripts/agent/ws.mjs status
node .github/scripts/agent/ws.mjs plan --task "..." \
  --seam engine-api=additive \
  --step id=seam:repo=maius:kind=seam:areas=contract \
  --step id=engine:repo=maius:areas=api:after=seam \
  --step id=app:repo=novum:areas=screens:after=seam:task-kind=blood
node .github/scripts/agent/ws.mjs approve --by "Maciej, thread X, date"   # only for breaking seams
node .github/scripts/agent/ws.mjs start seam              # writes the step's contract in its repo
node .github/scripts/agent/ws.mjs seam pin engine-api --consumer novum   # after the seam step lands
node .github/scripts/agent/ws.mjs verify                  # every step's gate, in land order
node .github/scripts/agent/ws.mjs land --check            # final mode for all steps
node .github/scripts/agent/ws.mjs issue                   # body for the changeset's GitHub issue
node .github/scripts/agent/ws.mjs close
```

Step ids become contract ids `<changeset>-<step>`. A step lands as its repository's `landing` says: in TSOS on branch `cs/<changeset>/<step>` with its own pull request, elsewhere as a commit pushed to `main`. A seam step holds only the contract, its examples and its contract tests. Steps whose `after` are closed may run in parallel, each in its own worktree. Cloud sessions are thrown away: post `ws.mjs issue` output to a GitHub issue labelled `changeset` in the repository of the first step, and restore from its JSON block.

## Delegation and ledger

```bash
node .github/scripts/agent/ws.mjs route --kind mechanical [--avoid codex]
node .github/scripts/agent/ws.mjs ledger [--kind KIND]
```

Task kinds: `read`, `mechanical`, `tests`, `triage`, `typescript`, `blood`, `seam`, `kit`, `scope`. The last four always stay with the orchestrator tier. Otherwise the router takes the cheapest agent with at least 5 ledger rows, 80% first-try gate passes and at most 1 revision round on average; without data it uses the static order. `close --session ID` reads token and cost totals for Claude Code or Codex sessions from ccusage (`npx -y ccusage@20 session --json --offline --id ID`, telemetry off). The ledger is `<workspace>/.agent-cache/ledger.jsonl`, local and never committed.

## Calibration

Before a lens runs unattended, test it on diffs with one planted problem each and on clean diffs; record kept, dropped and missed findings in `.agent-cache/calibration/`. A lens that misses a planted blocker gets a stronger model in its agent file. Seam lens plants: a renamed field declared `additive`, a consumer reading an undeclared field, examples changed without the contract.
