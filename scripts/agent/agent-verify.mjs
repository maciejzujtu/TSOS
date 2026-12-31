#!/usr/bin/env node
// Contract and gate for one repository. See docs/agent/WORKFLOW.md.
import { readFileSync } from 'node:fs';
import {
  LENS_ORDER,
  LENSES,
  REPO_ROOT,
  appendLedger,
  archiveActive,
  buildBrief,
  buildWorkerBrief,
  checkFindings,
  createContract,
  flagHas,
  flagMany,
  flagOne,
  effectiveChecks,
  fetchUsage,
  formatReport,
  ledgerRow,
  loadContract,
  loadMap,
  loadReport,
  parseArgs,
  passed,
  reportPath,
  saveReport,
  signatureOf,
  validateContract,
  verifyContract,
} from './lib/agent-core.mjs';

const root = process.env.AGENT_ROOT || REPO_ROOT;

const USAGE = `Usage:
  agent-verify.mjs create --task TEXT [--area AREA]... [--allow PATH]... [--checks a,b]
                          [--criterion id=COMMAND]... [--mac-criterion id=COMMAND]...
                          [--unprotect RULE]... [--id ID] [--base REF] [--force]
                          [--kind KIND] [--agent AGENT] [--changeset ID --step ID]
  agent-verify.mjs show
  agent-verify.mjs verify [--full] [--final] [--json] [--timeout MS]
  agent-verify.mjs brief --lens ${LENS_ORDER.join('|')}
  agent-verify.mjs brief --worker
  agent-verify.mjs findings [FILE]
  agent-verify.mjs close [--session ID]... [--input-tokens N --output-tokens N --cost USD] [--no-ledger]`;

const one = flagOne;
const many = flagMany;
const has = flagHas;

function cmdCreate(flags) {
  const contract = createContract(root, {
    task: one(flags, 'task'),
    areas: many(flags, 'area'),
    allow: many(flags, 'allow'),
    checks: many(flags, 'checks').flatMap(value => value.split(',')).map(value => value.trim()).filter(Boolean),
    criteria: [...many(flags, 'criterion'), ...many(flags, 'mac-criterion').map(spec => `mac:${spec}`)],
    unprotect: many(flags, 'unprotect'),
    id: one(flags, 'id'),
    base: one(flags, 'base'),
    force: has(flags, 'force'),
    changeset: one(flags, 'changeset') || null,
    step: one(flags, 'step') || null,
    agent: one(flags, 'agent') || null,
    kind: one(flags, 'kind') || null,
  });
  const map = loadMap(root);
  console.log(`Contract ${contract.id} created`);
  console.log(`Base: ${contract.base}`);
  console.log(`Allow: ${contract.allow.join(', ')}`);
  console.log(`Protect: ${contract.protect.length} rules (release one with --unprotect when needed)`);
  console.log(`Checks: ${effectiveChecks(contract, map, []).map(item => item.name).join(', ')}${contract.checks.length ? '' : ' (area checks added from touched areas)'}`);
  console.log(`Review plan: ${contract.reviewers.join(', ')}`);
  if (contract.criteria.length) console.log(`Criteria: ${contract.criteria.map(item => `${item.id}${item.host === 'mac' ? ' (mac)' : ''}`).join(', ')}`);
  if (contract.agent) console.log(`Agent: ${contract.agent}`);
}

function requireContract() {
  const loaded = loadContract(root);
  if (!loaded) throw new Error('No active contract. Create one with "agent-verify.mjs create --task ... --area ...".');
  const errors = validateContract(loaded.contract, loadMap(root));
  if (errors.length) throw new Error(`Invalid contract: ${errors.join('; ')}`);
  return loaded.contract;
}

function cmdShow() {
  const contract = requireContract();
  console.log(JSON.stringify(contract, null, 2));
  const report = loadReport(root, contract.id);
  console.log(report ? `\n--- last gate report ---\n${formatReport(report)}` : '\nNo gate report yet. Run "agent-verify.mjs verify".');
}

function cmdVerify(flags) {
  const contract = requireContract();
  const timeoutMs = Number(one(flags, 'timeout')) || undefined;
  const report = verifyContract({ root, contract, full: has(flags, 'full'), final: has(flags, 'final'), timeoutMs });
  report.signature = signatureOf(report);
  report.stopBlocks = 0;
  const file = saveReport(root, report);
  if (has(flags, 'json')) console.log(JSON.stringify(report, null, 2));
  else console.log(`${formatReport(report)}\nReport: ${file}`);
  if (!passed(report)) process.exitCode = 1;
}

function cmdBrief(flags) {
  const contract = requireContract();
  if (has(flags, 'worker')) {
    console.log(buildWorkerBrief({ root, contract }));
    return;
  }
  const lens = one(flags, 'lens');
  if (!lens) throw new Error(`brief needs --lens ${LENS_ORDER.join('|')} or --worker`);
  if (!Object.hasOwn(LENSES, lens)) throw new Error(`Unknown lens: ${lens}. Use ${LENS_ORDER.join(', ')}.`);
  console.log(buildBrief({ root, contract, lens, report: loadReport(root, contract.id) }));
}

function cmdFindings(positional) {
  const contract = requireContract();
  const source = positional[0] ? readFileSync(positional[0], 'utf8') : readFileSync(0, 'utf8');
  let payload;
  try {
    payload = JSON.parse(source);
  } catch {
    throw new Error('Findings input must be valid JSON.');
  }
  const result = checkFindings({ root, contract, payload });
  console.log(JSON.stringify(result, null, 2));
  if (result.verdict === 'block') process.exitCode = 1;
}

function cmdClose(flags) {
  const contract = requireContract();
  let usage = null;
  const sessions = many(flags, 'session');
  if (sessions.length) {
    usage = fetchUsage(sessions);
    if (!usage) console.error('ccusage gave no usage for those sessions; the ledger row records gate results only.');
  } else {
    const [input, output, cost] = ['input-tokens', 'output-tokens', 'cost'].map(name => Number(one(flags, name)));
    if ([input, output, cost].some(Number.isFinite)) {
      usage = {
        inputTokens: Number.isFinite(input) ? input : null,
        outputTokens: Number.isFinite(output) ? output : null,
        totalTokens: [input, output].filter(Number.isFinite).reduce((a, b) => a + b, 0) || null,
        costUsd: Number.isFinite(cost) ? cost : null,
        source: 'manual',
      };
    }
  }
  if (!has(flags, 'no-ledger')) {
    const file = appendLedger(root, ledgerRow(root, contract, usage));
    console.log(`Ledger row added to ${file}`);
  }
  archiveActive(root);
  console.log(`Contract ${contract.id} closed. Report kept at ${reportPath(root, contract.id)}.`);
}

function main() {
  const [command, ...rest] = process.argv.slice(2);
  const { positional, flags } = parseArgs(rest);
  if (command === 'create') return cmdCreate(flags);
  if (command === 'show') return cmdShow();
  if (command === 'verify') return cmdVerify(flags);
  if (command === 'brief') return cmdBrief(flags);
  if (command === 'findings') return cmdFindings(positional);
  if (command === 'close') return cmdClose(flags);
  if (command === 'help' || command === '--help') return console.log(USAGE);
  throw new Error(USAGE);
}

try {
  main();
} catch (error) {
  console.error(error.message);
  process.exitCode = 2;
}
