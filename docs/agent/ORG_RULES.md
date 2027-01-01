# USiOS agent rules

Rules for every agent in every USiOS repository: Claude, Codex, workers, reviewers and hooks. This file is a kit copy: change it only in `autismllc/.github`, never in place. Commands and details are in [WORKFLOW.md](WORKFLOW.md).

## The repositories

- **Novum** (`autismllc/Novum`, private): the iOS app, in Blood with a thin Xcode host. Consumes the `engine-api` seam.
- **Maius** (`autismllc/Maius`, private): the engine, TypeScript on Node. Produces `engine-api`, consumes `tsos-sdk`.
- **TSOS** (`maciejzujtu/TSOS`): the USOS SDK, TypeScript on npm. Produces `tsos-sdk`.
- **.github** (`autismllc/.github`, **public**): this kit, `workspace.json` and these rules. Nothing private about Novum, Maius, students or accounts goes there. A session that needs it attaches it itself (owner `autismllc`, repo `.github`).

## Finding context

- Run `node scripts/agent/agent-context.mjs` to list the repo's areas; pass an area or path for its entry points, neighbours, rules and checks. Without a shell, read the area in `docs/agent/map.json`.
- Read only what the task needs. Search with `agent-context.mjs find TEXT AREA`, `git grep` or `rg`, inside one area where you can; they skip ignored files. Never run `grep -r` or `find` from a repository root. Open files in `.claude`, `.agents` and `.codex` by their path.
- Across repositories, use `node scripts/agent/ws.mjs status` from a workspace with all checkouts side by side.

## Safety

- Never read credentials or `.env*` files, signing material, USOS tokens or the Consumer secret. Never print exported secrets. Never put real student data or tokens in code, logs, fixtures, reports or caches.
- Tests make no live USOS calls and use no real accounts.
- Novum never holds the USOS Consumer secret and never calls USOS directly.
- UJ only, unofficial: no UJ logos or branding.

## Delegated work

- One active contract per repository, written by the orchestrator before editing. A worker edits only the contract's `allow` paths and never protected files (`AGENTS.md`, `CLAUDE.md`, `docs/agent/`, `scripts/agent/`, `.claude/`, `.codex/`, `.agents/`, manifests, lockfiles). Wrong contract: stop and report.
- Done means `node scripts/agent/agent-verify.mjs verify` passes, run by the gate, not claimed by the worker. `pass-pending-mac` is enough for a worker; landing needs a Mac run.
- Reviewers are read-only, one lens each; a finding counts only if it quotes a changed line. The orchestrator anchors findings and decides.
- Work that spans repositories is a changeset (`ws.mjs plan`). A seam changes first, alone, in the producer; consumers pin it and never edit it. A consumer that finds the seam wrong stops and reports.
- Two failed revision cycles go to the orchestrator, then to Maciej.
- Routing between Claude and Codex follows the `delegate` skill and the ledger (`ws.mjs route`).

## Human decisions

Maciej decides: every TSOS pull request merge; releases (npm publish, Maius deploys, TestFlight and App Store builds); breaking seam changes; anything with real credentials or accounts; new kinds of stored, logged or transmitted student data; kit and rule changes; Blood upgrades; new repositories and seams.

## Commits

- End every commit message with `Co-authored-by: Maciej <230854084+maciejzujtu@users.noreply.github.com>`. Use that noreply address, never a personal email.
- Commit only inside the contract's scope.
- How work lands is set per repository by `landing` in `workspace.json`. TSOS (`pr`): commit on a branch and open a pull request; Maciej merges it. Novum, Maius and .github (`push`): commit and push straight to `main` once the gate passes, with no branch or pull request.

## Writing

- Do not write markdown meant for people to read (READMEs, org profile, guides); Maciej writes those. Agent files (`AGENTS.md`, `docs/agent/`, agent and skill definitions) are fine.
- Blood is pre-alpha (pinned in `workspace.json`). Apply the Blood skill in `.agents/skills/blood` when editing `.blood` files; do not guess syntax.
