#!/usr/bin/env node
// Workspace tool: several repositories, one changeset. See docs/agent/WORKFLOW.md.
import { copyFileSync, existsSync, mkdirSync, readFileSync, symlinkSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import {
  CACHE_DIR,
  KIT_FILES,
  KIT_LOCK,
  KIT_VERSION,
  REPO_ROOT,
  archiveActive,
  checkSeams,
  contractPath,
  createContract,
  findWorkspace,
  flagHas,
  flagMany,
  flagOne,
  formatReport,
  git,
  headSha,
  kitStatus,
  ledgerFile,
  loadContract,
  loadMap,
  loadReport,
  parseArgs,
  passed,
  pinSeam,
  readLedger,
  repoDir,
  reportPath,
  route,
  saveReport,
  sha256File,
  signatureOf,
  verifyContract,
} from './lib/agent-core.mjs';

const USAGE = `Usage:
  ws.mjs status
  ws.mjs init [--link NAME=PATH]...
  ws.mjs kit sync [--repo NAME]... | ws.mjs kit check
  ws.mjs seam pin SEAM --consumer REPO [--commit REF]
  ws.mjs plan --task TEXT --step id=ID:repo=REPO:kind=seam|impl:areas=A+B[:after=X+Y][:agent=AGENT][:task-kind=KIND]...
              [--seam NAME=none|additive|breaking]... [--id ID] [--force]
  ws.mjs start STEP [--agent AGENT] [--criterion id=COMMAND]... [--mac-criterion id=COMMAND]... [--allow PATH]...
  ws.mjs verify [--final]
  ws.mjs land --check
  ws.mjs approve --by "<who, where, when>"
  ws.mjs show | ws.mjs issue | ws.mjs close
  ws.mjs ledger [--kind KIND]
  ws.mjs route --kind KIND [--avoid codex|claude]`;

function workspace() {
  const found = findWorkspace(process.env.USIOS_WORKSPACE || process.cwd()) || findWorkspace(REPO_ROOT);
  if (!found) throw new Error('No workspace found: put the kit home checkout at <workspace>/.github, or set USIOS_WORKSPACE.');
  return found;
}

function repoNames(ws) {
  return Object.keys(ws.manifest.repos || {});
}

function changesetDir(ws) {
  return join(ws.dir, CACHE_DIR, 'changesets');
}

function activeId(ws) {
  const pointer = join(changesetDir(ws), 'active');
  return existsSync(pointer) ? readFileSync(pointer, 'utf8').trim() || null : null;
}

function loadChangeset(ws, id = activeId(ws)) {
  if (!id) throw new Error('No active changeset. Create one with ws.mjs plan.');
  const file = join(changesetDir(ws), `${id}.json`);
  if (!existsSync(file)) throw new Error(`Changeset ${id} not found at ${file}`);
  return JSON.parse(readFileSync(file, 'utf8'));
}

function saveChangeset(ws, changeset) {
  mkdirSync(changesetDir(ws), { recursive: true });
  writeFileSync(join(changesetDir(ws), `${changeset.id}.json`), `${JSON.stringify(changeset, null, 2)}\n`);
}

// --- status -----------------------------------------------------------------

function cmdStatus() {
  const ws = workspace();
  const home = repoDir(ws, ws.manifest.kitHome);
  console.log(`Workspace: ${ws.dir}`);
  const active = activeId(ws);
  console.log(`Active changeset: ${active || 'none'}`);
  for (const name of repoNames(ws)) {
    const dir = repoDir(ws, name);
    if (!existsSync(join(dir, '.git'))) {
      console.log(`- ${name}: not checked out (${dir})`);
      continue;
    }
    const branch = git(dir, ['rev-parse', '--abbrev-ref', 'HEAD']).stdout.trim();
    const dirty = git(dir, ['status', '--porcelain']).stdout.split('\n').filter(Boolean).length;
    const loaded = loadContract(dir, contractPath(dir));
    let kit = 'no map';
    let seams = '';
    if (existsSync(join(dir, 'docs/agent/map.json'))) {
      const map = loadMap(dir);
      const status = kitStatus(dir, map);
      kit = status.home ? 'kit home' : status.ok ? (behind(home, dir) ? 'kit copy behind kit home' : 'kit in sync') : `kit drift (${status.problems.length})`;
      if (Object.keys(map.seams.consumes).length) {
        const seamStatus = checkSeams(dir, map, { workspace: ws });
        seams = seamStatus.ok ? ', seams ok' : `, seams: ${seamStatus.problems.join('; ')}`;
      }
    }
    const landing = ws.manifest.repos[name].landing === 'pr' ? 'lands by pull request' : 'lands by push to main';
    console.log(`- ${name}: ${branch}${dirty ? ` (${dirty} changed)` : ''}, ${landing}, contract ${loaded ? `${loaded.contract.id} [${loaded.contract.status}]` : 'none'}, ${kit}${seams}`);
  }
}

function behind(home, dir) {
  if (!existsSync(join(dir, KIT_LOCK)) || resolve(home) === resolve(dir)) return false;
  const lock = JSON.parse(readFileSync(join(dir, KIT_LOCK), 'utf8'));
  return KIT_FILES.some(path => existsSync(join(home, path)) && lock.files?.[path] !== sha256File(join(home, path)));
}

// --- init ---------------------------------------------------------------------

function cmdInit(flags) {
  const ws = workspace();
  for (const spec of flagMany(flags, 'link')) {
    const [name, target] = spec.split('=');
    const dir = repoDir(ws, name);
    if (existsSync(dir)) continue;
    mkdirSync(dirname(dir), { recursive: true });
    symlinkSync(resolve(target), dir, 'dir');
    console.log(`Linked ${dir} -> ${resolve(target)}`);
  }
  const home = repoDir(ws, ws.manifest.kitHome);
  mkdirSync(join(ws.dir, '.claude'), { recursive: true });
  const settings = JSON.parse(readFileSync(join(home, '.claude/settings.json'), 'utf8'));
  const rewrite = value => value.replaceAll('$CLAUDE_PROJECT_DIR/scripts/agent', `${home}/scripts/agent`);
  for (const entries of Object.values(settings.hooks || {})) {
    for (const entry of entries) for (const hook of entry.hooks || []) hook.command = rewrite(hook.command);
  }
  writeFileSync(join(ws.dir, '.claude/settings.json'), `${JSON.stringify(settings, null, 2)}\n`);
  writeFileSync(join(ws.dir, 'CLAUDE.md'), `@${ws.manifest.kitHome}/docs/agent/ORG_RULES.md\n@${ws.manifest.kitHome}/docs/agent/WORKFLOW.md\n`);
  mkdirSync(join(ws.dir, CACHE_DIR), { recursive: true });
  console.log(`Workspace hooks and CLAUDE.md written in ${ws.dir}`);
}

// --- kit ------------------------------------------------------------------------

function cmdKit(positional, flags) {
  const ws = workspace();
  const home = repoDir(ws, ws.manifest.kitHome);
  const [action] = positional;
  const targets = flagMany(flags, 'repo').length ? flagMany(flags, 'repo') : repoNames(ws).filter(name => name !== ws.manifest.kitHome);
  if (action === 'check') {
    let bad = 0;
    for (const name of targets) {
      const dir = repoDir(ws, name);
      if (!existsSync(join(dir, 'docs/agent/map.json'))) {
        console.log(`${name}: no map`);
        continue;
      }
      const status = kitStatus(dir);
      const late = behind(home, dir);
      if (!status.ok || late) bad += 1;
      console.log(`${name}: ${status.ok ? 'matches its lock' : status.problems.join('; ')}${late ? '; behind kit home' : ''}`);
    }
    if (bad) process.exitCode = 1;
    return;
  }
  if (action !== 'sync') throw new Error(USAGE);
  const commit = git(home, ['rev-parse', 'HEAD']).stdout.trim() || null;
  for (const name of targets) {
    const dir = repoDir(ws, name);
    if (!existsSync(dir)) {
      console.log(`${name}: not checked out, skipped`);
      continue;
    }
    const files = {};
    for (const path of KIT_FILES) {
      const source = join(home, path);
      if (!existsSync(source)) throw new Error(`Kit home is missing ${path}`);
      mkdirSync(dirname(join(dir, path)), { recursive: true });
      copyFileSync(source, join(dir, path));
      files[path] = sha256File(join(dir, path));
    }
    const lock = { version: 1, kit: KIT_VERSION, source: { repo: ws.manifest.repos[ws.manifest.kitHome].github, commit }, syncedAt: new Date().toISOString(), files };
    writeFileSync(join(dir, KIT_LOCK), `${JSON.stringify(lock, null, 2)}\n`);
    console.log(`${name}: ${KIT_FILES.length} kit files synced`);
  }
}

// --- seams ------------------------------------------------------------------------

function cmdSeam(positional, flags) {
  const [action, seam] = positional;
  if (action !== 'pin' || !seam) throw new Error(USAGE);
  const consumer = flagOne(flags, 'consumer');
  if (!consumer) throw new Error('seam pin needs --consumer REPO');
  const lock = pinSeam({ workspace: workspace(), seam, consumer, commit: flagOne(flags, 'commit') || 'HEAD' });
  console.log(`${seam} pinned in ${consumer} to ${lock.producer}@${lock.commit.slice(0, 12)} (${Object.keys(lock.files).length} files)`);
}

// --- changesets ---------------------------------------------------------------------

export function parseStep(spec) {
  const step = { after: [], areas: [] };
  for (const part of spec.split(':')) {
    const index = part.indexOf('=');
    if (index <= 0) throw new Error(`Bad --step part "${part}" in ${spec}`);
    const key = part.slice(0, index);
    const value = part.slice(index + 1);
    if (key === 'after' || key === 'areas') step[key] = value.split('+').filter(Boolean);
    else if (['id', 'repo', 'kind', 'agent', 'task-kind'].includes(key)) step[key === 'task-kind' ? 'taskKind' : key] = value;
    else throw new Error(`Unknown --step key ${key}`);
  }
  if (!step.id || !/^[a-z0-9][a-z0-9-]*$/.test(step.id)) throw new Error(`--step needs id=<slug>: ${spec}`);
  if (!step.repo) throw new Error(`--step needs repo=: ${spec}`);
  step.kind ||= 'impl';
  if (!['seam', 'impl', 'kit'].includes(step.kind)) throw new Error(`step kind must be seam, impl or kit: ${spec}`);
  return step;
}

export function landOrder(steps) {
  const order = [];
  const done = new Set();
  const ids = new Set(steps.map(step => step.id));
  for (const step of steps) for (const dep of step.after) if (!ids.has(dep)) throw new Error(`Step ${step.id} waits on unknown step ${dep}`);
  while (order.length < steps.length) {
    const next = steps.find(step => !done.has(step.id) && step.after.every(dep => done.has(dep)));
    if (!next) throw new Error('Steps have a cycle in `after`.');
    order.push(next.id);
    done.add(next.id);
  }
  return order;
}

function cmdPlan(flags) {
  const ws = workspace();
  const task = flagOne(flags, 'task');
  if (!task) throw new Error('plan needs --task');
  const steps = flagMany(flags, 'step').map(parseStep);
  if (!steps.length) throw new Error('plan needs at least one --step');
  for (const step of steps) {
    if (!ws.manifest.repos[step.repo]) throw new Error(`Unknown repo ${step.repo}`);
  }
  const seams = flagMany(flags, 'seam').map(spec => {
    const [seam, impact = 'additive'] = spec.split('=');
    if (!ws.manifest.seams?.[seam]) throw new Error(`Unknown seam ${seam}`);
    if (!['none', 'additive', 'breaking'].includes(impact)) throw new Error(`Seam impact must be none, additive or breaking: ${spec}`);
    return { seam, impact };
  });
  for (const step of steps.filter(s => s.kind === 'seam')) {
    const produced = seams.some(({ seam }) => ws.manifest.seams[seam].producer === step.repo);
    if (!produced) throw new Error(`Seam step ${step.id} is in ${step.repo}, which produces none of the declared seams`);
  }
  const slug = task.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 36).replace(/-+$/, '');
  const id = flagOne(flags, 'id') || `cs-${slug}`;
  const current = activeId(ws);
  if (current && current !== id && !flagHas(flags, 'force')) throw new Error(`Changeset ${current} is active. Close it with ws.mjs close or pass --force.`);
  const changeset = {
    version: 1,
    id,
    task,
    createdAt: new Date().toISOString(),
    seams,
    steps,
    land: landOrder(steps),
    human: seams.filter(s => s.impact === 'breaking').map(s => `approve breaking change to ${s.seam}`),
    status: 'active',
  };
  saveChangeset(ws, changeset);
  writeFileSync(join(changesetDir(ws), 'active'), `${id}\n`);
  console.log(`Changeset ${id}: ${steps.length} steps, land order ${changeset.land.join(' -> ')}`);
  if (changeset.human.length) console.log(`Needs a human decision first: ${changeset.human.join('; ')}`);
}

function stepContractId(changeset, step) {
  return `${changeset.id}-${step.id}`.slice(0, 60).replace(/-+$/, '');
}

function cmdStart(positional, flags) {
  const ws = workspace();
  const changeset = loadChangeset(ws);
  const step = changeset.steps.find(item => item.id === positional[0]);
  if (!step) throw new Error(`Unknown step ${positional[0]}. Steps: ${changeset.steps.map(s => s.id).join(', ')}`);
  const waiting = step.after.filter(dep => !stepClosed(ws, changeset, dep));
  if (waiting.length && !flagHas(flags, 'force')) throw new Error(`Step ${step.id} waits on ${waiting.join(', ')}. Close those first or pass --force.`);
  if (changeset.human.length && step.kind === 'seam' && !changeset.approved) {
    throw new Error(`Step ${step.id} needs a recorded human decision first: ${changeset.human.join('; ')}. Record it with ws.mjs approve --by "<who, where, when>".`);
  }
  const root = repoDir(ws, step.repo);
  const contract = createContract(root, {
    task: `${changeset.task} — ${step.kind} step ${step.id}`,
    areas: step.areas,
    allow: flagMany(flags, 'allow'),
    criteria: [...flagMany(flags, 'criterion'), ...flagMany(flags, 'mac-criterion').map(spec => `mac:${spec}`)],
    id: stepContractId(changeset, step),
    force: flagHas(flags, 'force'),
    changeset: changeset.id,
    step: step.id,
    agent: flagOne(flags, 'agent') || step.agent || null,
    kind: step.taskKind || (step.kind === 'seam' ? 'seam' : null),
  });
  const seam = changeset.seams.find(s => ws.manifest.seams[s.seam].producer === step.repo || ws.manifest.seams[s.seam].consumers.includes(step.repo));
  if (seam) {
    contract.seamImpact = seam.impact;
    writeFileSync(contractPath(root), `${JSON.stringify(contract, null, 2)}\n`);
  }
  console.log(`Step ${step.id} started in ${step.repo} as contract ${contract.id}. Allow: ${contract.allow.join(', ')}`);
}

function stepClosed(ws, changeset, stepId) {
  const step = changeset.steps.find(item => item.id === stepId);
  const root = repoDir(ws, step.repo);
  return existsSync(join(root, CACHE_DIR, 'reports', `closed-${stepContractId(changeset, step)}.json`));
}

function stepContract(ws, changeset, step) {
  const root = repoDir(ws, step.repo);
  const id = stepContractId(changeset, step);
  const active = loadContract(root, contractPath(root));
  if (active?.contract.id === id) return { root, contract: active.contract, state: 'active' };
  const closed = join(root, CACHE_DIR, 'reports', `closed-${id}.json`);
  if (existsSync(closed)) return { root, contract: JSON.parse(readFileSync(closed, 'utf8')).contract, state: 'closed' };
  return { root, contract: null, state: 'not started' };
}

function cmdVerify(flags, { final = flagHas(flags, 'final') } = {}) {
  const ws = workspace();
  const changeset = loadChangeset(ws);
  let failed = 0;
  for (const id of changeset.land) {
    const step = changeset.steps.find(item => item.id === id);
    const { root, contract, state } = stepContract(ws, changeset, step);
    if (!contract) {
      console.log(`[${final ? 'fail' : 'wait'}] ${id} (${step.repo}): not started`);
      if (final) failed += 1;
      continue;
    }
    if (state === 'closed' && !final) {
      const report = loadReport(root, contract.id);
      console.log(`[closed] ${id} (${step.repo}): last verdict ${report?.verdict ?? 'unknown'}`);
      continue;
    }
    const report = verifyContract({ root, contract, final });
    report.signature = signatureOf(report);
    report.stopBlocks = 0;
    saveReport(root, report);
    if (!passed(report)) failed += 1;
    console.log(`[${report.verdict}] ${id} (${step.repo})`);
    if (!passed(report)) console.log(formatReport(report).split('\n').map(line => `    ${line}`).join('\n'));
  }
  if (failed) process.exitCode = 1;
}

function cmdShow() {
  console.log(JSON.stringify(loadChangeset(workspace()), null, 2));
}

// The body of the changeset's GitHub issue: the record a later session
// restores from. The JSON block is authoritative.
function cmdIssue() {
  const ws = workspace();
  const changeset = loadChangeset(ws);
  const lines = [`Changeset \`${changeset.id}\`: ${changeset.task}`, '', '| Step | Repo | Kind | After | State | Last gate |', '| --- | --- | --- | --- | --- | --- |'];
  for (const id of changeset.land) {
    const step = changeset.steps.find(item => item.id === id);
    const { root, contract, state } = stepContract(ws, changeset, step);
    const report = contract ? loadReport(root, contract.id) : null;
    lines.push(`| ${id} | ${step.repo} | ${step.kind} | ${step.after.join(', ') || '—'} | ${state} | ${report?.verdict ?? '—'} |`);
  }
  lines.push('', '```json', JSON.stringify(changeset, null, 2), '```');
  console.log(lines.join('\n'));
}

function cmdClose() {
  const ws = workspace();
  const changeset = loadChangeset(ws);
  const open = changeset.steps.filter(step => stepContract(ws, changeset, step).state === 'active');
  if (open.length) throw new Error(`Close the active step contracts first: ${open.map(s => s.id).join(', ')}`);
  changeset.status = 'closed';
  changeset.closedAt = new Date().toISOString();
  saveChangeset(ws, changeset);
  writeFileSync(join(changesetDir(ws), 'active'), '');
  console.log(`Changeset ${changeset.id} closed.`);
}

// --- ledger and routing -----------------------------------------------------------

function cmdLedger(flags) {
  const ws = workspace();
  const rows = readLedger(ledgerFile(repoDir(ws, ws.manifest.kitHome)));
  const kind = flagOne(flags, 'kind');
  const groups = new Map();
  for (const row of rows.filter(r => !kind || r.kind === kind)) {
    const key = `${row.kind}\t${row.agent}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(row);
  }
  if (!groups.size) {
    console.log('Ledger is empty.');
    return;
  }
  console.log('kind\tagent\tsteps\tfirst-pass\tavg rounds\tavg tokens\tavg cost');
  for (const [key, list] of groups) {
    const firstPass = list.filter(r => r.firstVerdict && r.firstVerdict !== 'fail').length / list.length;
    const rounds = list.reduce((sum, r) => sum + (r.revisionRounds || 0), 0) / list.length;
    const withUsage = list.filter(r => r.usage?.totalTokens);
    const tokens = withUsage.length ? Math.round(withUsage.reduce((s, r) => s + r.usage.totalTokens, 0) / withUsage.length) : '—';
    const costs = list.filter(r => Number.isFinite(r.usage?.costUsd));
    const cost = costs.length ? `$${(costs.reduce((s, r) => s + r.usage.costUsd, 0) / costs.length).toFixed(3)}` : '—';
    console.log(`${key}\t${list.length}\t${Math.round(firstPass * 100)}%\t${rounds.toFixed(2)}\t${tokens}\t${cost}`);
  }
}

function cmdRoute(flags) {
  const ws = workspace();
  const kind = flagOne(flags, 'kind');
  if (!kind) throw new Error('route needs --kind');
  const rows = readLedger(ledgerFile(repoDir(ws, ws.manifest.kitHome)));
  const result = route(rows, kind, { avoid: flagMany(flags, 'avoid') });
  console.log(`${kind} -> ${result.agent} (${result.reason})`);
  for (const stat of result.stats) {
    console.log(`  ${stat.agent}: ${stat.rows} steps${stat.firstPass === null ? '' : `, ${Math.round(stat.firstPass * 100)}% first-pass, ${stat.rounds.toFixed(2)} rounds`}${stat.avgTokens ? `, ~${stat.avgTokens} tokens` : ''}`);
  }
}

function main() {
  const [command, ...rest] = process.argv.slice(2);
  const { positional, flags } = parseArgs(rest);
  if (command === 'status') return cmdStatus();
  if (command === 'init') return cmdInit(flags);
  if (command === 'kit') return cmdKit(positional, flags);
  if (command === 'seam') return cmdSeam(positional, flags);
  if (command === 'plan') return cmdPlan(flags);
  if (command === 'start') return cmdStart(positional, flags);
  if (command === 'verify') return cmdVerify(flags);
  if (command === 'land') {
    if (!flagHas(flags, 'check')) throw new Error('land only checks: ws.mjs land --check. Merging is a human step.');
    return cmdVerify(flags, { final: true });
  }
  if (command === 'show') return cmdShow();
  if (command === 'issue') return cmdIssue();
  if (command === 'close') return cmdClose();
  if (command === 'ledger') return cmdLedger(flags);
  if (command === 'route') return cmdRoute(flags);
  if (command === 'approve') {
    const ws = workspace();
    const changeset = loadChangeset(ws);
    const note = flagOne(flags, 'by');
    if (!note) throw new Error('approve needs --by "<who, where, when>"');
    changeset.approved = { by: note, at: new Date().toISOString() };
    saveChangeset(ws, changeset);
    return console.log(`Recorded approval for ${changeset.id}: ${note}`);
  }
  if (command === 'help' || command === '--help' || !command) return console.log(USAGE);
  throw new Error(USAGE);
}

if (resolve(process.argv[1] || '') === resolve(new URL(import.meta.url).pathname)) {
  try {
    main();
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}

void archiveActive; void headSha; void reportPath;
