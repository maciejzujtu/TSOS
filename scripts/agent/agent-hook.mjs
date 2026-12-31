#!/usr/bin/env node
// Claude Code hook entry point. Keep this file thin: the rules live in
// scripts/agent/lib/agent-core.mjs.
//
//   node scripts/agent/agent-hook.mjs pre-tool-use   # denies secret reads and out-of-contract writes
//   node scripts/agent/agent-hook.mjs stop           # blocks completion until every active gate passes
//   node scripts/agent/agent-hook.mjs subagent-stop  # blocks a worker (Claude or Codex) that left out-of-scope edits
//
// Unlike KSI, the contract is looked up per file: a session started at the
// workspace root can touch several repositories, and each write is checked
// against the contract of the repository that owns the file.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import {
  LENSES,
  MAX_STOP_BLOCKS,
  REPO_ROOT,
  changedFiles,
  contractPath,
  evaluateScope,
  findWorkspace,
  gitTop,
  loadMap,
  loadReport,
  matchesRule,
  normalizeRel,
  passed,
  repoDir,
  saveReport,
  secretPath,
  signatureOf,
  validateContract,
  verifyContract,
} from './lib/agent-core.mjs';

const WRITE_TOOLS = new Set(['Write', 'Edit', 'MultiEdit', 'NotebookEdit', 'NotebookWrite']);
const READ_TOOLS = new Set(['Read', 'Grep', 'Glob']);
const CREDENTIAL_TOKEN = /(?:^|[\s'"=/(])(\.env(?:\.[A-Za-z0-9_-]+)?|\.dev\.vars(?:\.[A-Za-z0-9_-]+)?|[^\s'"|;&]+\.(?:pem|key|p12|pfx|p8|mobileprovision))(?=$|[\s'"`;),])/g;
const READER_OR_WRITE = /(?:^|[|;&(]\s*|\$\(\s*)(?:cat|head|tail|less|more|sed|awk|cut|grep|egrep|rg|strings|xxd|od|base64|source|\.|tee|cp|mv)\b|>\s*$/;

function readPayload() {
  try {
    const raw = readFileSync(0, 'utf8');
    return raw.trim() ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

// The active contract of the repository at `root`, or null.
function activeContract(root) {
  const file = process.env.AGENT_CONTRACT && resolve(root) === resolve(REPO_ROOT) ? process.env.AGENT_CONTRACT : contractPath(root);
  if (!existsSync(file)) return null;
  let contract;
  try {
    contract = JSON.parse(readFileSync(file, 'utf8'));
  } catch {
    process.stderr.write(`agent-hook: unreadable contract at ${file}\n`);
    return null;
  }
  let map;
  try {
    map = loadMap(root);
  } catch {
    return null;
  }
  const errors = validateContract(contract, map);
  if (errors.length) {
    process.stderr.write(`agent-hook: invalid contract at ${file}: ${errors.join('; ')}\n`);
    return null;
  }
  return contract.status === 'active' ? contract : null;
}

function activeChangeset(workspace) {
  if (!workspace) return null;
  const pointer = join(workspace.dir, '.agent-cache', 'changesets', 'active');
  if (!existsSync(pointer)) return null;
  const id = readFileSync(pointer, 'utf8').trim();
  return id || null;
}

// Every repository root the hooks should look at for this session.
function sessionRoots(payload) {
  const cwd = payload.cwd || process.cwd();
  const roots = new Set();
  const top = gitTop(cwd);
  if (top) roots.add(top);
  const workspace = findWorkspace(top || cwd);
  if (workspace && (!top || resolve(cwd) === resolve(workspace.dir))) {
    for (const name of Object.keys(workspace.manifest.repos || {})) {
      const dir = repoDir(workspace, name);
      if (existsSync(join(dir, '.git'))) roots.add(dir);
    }
  }
  if (!roots.size) roots.add(REPO_ROOT);
  return { roots: [...roots], workspace };
}

function deny(reason) {
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: reason },
  }));
  process.exit(0);
}

function targetPaths(payload) {
  const input = payload.tool_input || {};
  const paths = [];
  for (const key of ['file_path', 'notebook_path', 'path']) {
    if (typeof input[key] === 'string' && input[key]) paths.push(input[key]);
  }
  return paths;
}

function secretCommand(command) {
  if (/\bprintenv\b/.test(command)) return 'printenv can expose exported credentials';
  for (const match of command.matchAll(CREDENTIAL_TOKEN)) {
    const token = match[1];
    if (!secretPath(token)) continue;
    const lineStart = command.lastIndexOf('\n', match.index) + 1;
    if (READER_OR_WRITE.test(command.slice(lineStart, match.index))) return `${token} is a credential file`;
  }
  return null;
}

function preToolUse(payload) {
  const tool = payload.tool_name || '';
  const cwd = payload.cwd || process.cwd();

  if (tool === 'Bash') {
    const command = typeof payload.tool_input?.command === 'string' ? payload.tool_input.command : '';
    const reason = secretCommand(command);
    if (reason) deny(`Blocked by repository rules: ${reason}. Never read credentials or .env files; never print exported secrets.`);
    return;
  }
  if (!WRITE_TOOLS.has(tool) && !READ_TOOLS.has(tool)) return;

  for (const target of targetPaths(payload)) {
    const absolute = resolve(cwd, target);
    if (secretPath(target) || secretPath(absolute)) {
      deny(`Blocked by repository rules: ${target} is a credential file. Use the .example files for reference and never read secrets or .env files.`);
    }
    if (!WRITE_TOOLS.has(tool)) continue;

    const owner = gitTop(absolute);
    if (!owner) continue;
    const rel = normalizeRel(relative(owner, absolute));
    const contract = activeContract(owner);
    if (!contract) {
      const workspace = findWorkspace(owner);
      const changeset = activeChangeset(workspace);
      if (changeset) {
        deny(`Changeset ${changeset} is active but ${owner} has no active contract. Start its step with ws.mjs start, or ask the orchestrator; do not edit repositories the changeset did not plan for.`);
      }
      continue;
    }
    const allowed = contract.allow.some(rule => matchesRule(rel, rule)) && !contract.protect.some(rule => matchesRule(rel, rule));
    if (!allowed) {
      deny(`Outside contract ${contract.id} (${contract.repo || owner}): ${rel} is not writable by this task. Allowed paths: ${contract.allow.join(', ')}. If the scope is wrong, stop and report to the orchestrator instead of editing around it.`);
    }
  }
}

function blockMessage(report) {
  const lines = [`Verification gate failed for ${report.repo || 'repo'} contract ${report.contractId} (${report.task}):`];
  for (const failure of report.failures) lines.push(`- ${failure}`);
  lines.push('Run `node scripts/agent/agent-verify.mjs verify` in that repository for the failing output and fix the work before finishing.');
  lines.push('If the contract is wrong, stop and ask the orchestrator to update or close it; do not weaken checks or tests.');
  return lines.join('\n');
}

function stop(payload) {
  const { roots } = sessionRoots(payload);
  const messages = [];
  for (const root of roots) {
    const contract = activeContract(root);
    if (!contract) continue;
    const report = verifyContract({ root, contract });
    const signature = signatureOf(report);
    const previous = loadReport(root, contract.id);
    report.signature = signature;
    const failing = !passed(report);
    report.stopBlocks = failing && previous?.signature === signature ? (previous.stopBlocks || 0) + 1 : (failing ? 1 : 0);
    saveReport(root, report);
    if (!failing) continue;
    if (report.stopBlocks >= MAX_STOP_BLOCKS) {
      process.stderr.write(`agent-hook: gate for ${contract.id} still failing after ${report.stopBlocks} stop attempts; allowing stop so the orchestrator can escalate.\n`);
      continue;
    }
    messages.push(blockMessage(report));
  }
  if (messages.length) {
    process.stderr.write(`${messages.join('\n\n')}\n`);
    process.exit(2);
  }
}

function subagentStop(payload) {
  const agentType = payload.agent_type || payload.subagent_type || '';
  if (!agentType) return; // Unknown caller: leave completion to the main stop hook.
  if (agentType.startsWith('review') || Object.hasOwn(LENSES, agentType)) return;
  // Everything else, including codex:codex-rescue, is a worker.
  const { roots } = sessionRoots(payload);
  const lines = [];
  for (const root of roots) {
    const contract = activeContract(root);
    if (!contract) continue;
    const scope = evaluateScope(contract, changedFiles(root, contract.base));
    if (scope.ok) continue;
    lines.push(`Worker ${agentType} left edits outside contract ${contract.id} in ${contract.repo || root}:`);
    for (const violation of scope.violations) lines.push(`- ${violation.path} (${violation.reason})`);
    lines.push(`Revert them or leave them for the orchestrator to contract separately. Allowed paths: ${contract.allow.join(', ')}.`);
  }
  if (lines.length) {
    process.stderr.write(`${lines.join('\n')}\n`);
    process.exit(2);
  }
}

try {
  const event = process.argv[2] || '';
  const payload = readPayload();
  if (event === 'pre-tool-use') preToolUse(payload);
  else if (event === 'stop') stop(payload);
  else if (event === 'subagent-stop') subagentStop(payload);
  else {
    process.stderr.write(`agent-hook: unknown event "${event}". Use pre-tool-use, stop or subagent-stop.\n`);
    process.exitCode = 1;
  }
} catch (error) {
  // Fail open for crashes so a broken hook cannot trap a session; the gate
  // still runs on the next stop attempt.
  process.stderr.write(`agent-hook: ${error.message}\n`);
}

void readdirSync;
