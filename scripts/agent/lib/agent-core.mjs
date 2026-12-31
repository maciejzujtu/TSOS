// USiOS agent kit core. Canonical copy lives in autismllc/.github; every other
// repository carries a hashed copy (scripts/agent/kit.lock). Ported from the
// KSI Analytics workflow and generalised for several repositories:
//   - checks are named commands declared in docs/agent/map.json (no Makefile)
//   - checks can be tied to a host (mac) and report pending elsewhere
//   - lens focus lines come from the map, so this file is the same everywhere
//   - seams (contracts between repositories) are locked and verified
//   - a ledger records how each delegated step went, for routing
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { appendFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, posix, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// scripts/agent/lib -> repository root. Tests copy scripts/ into temporary
// repositories, so this follows the copy rather than the caller's cwd.
export const REPO_ROOT = fileURLToPath(new URL('../../../', import.meta.url));

export const KIT_VERSION = '1.0.0';
export const MAP_FILE = 'docs/agent/map.json';
export const KIT_LOCK = 'scripts/agent/kit.lock';
export const CACHE_DIR = '.agent-cache';
export const CONTRACT_FILE = `${CACHE_DIR}/contract.json`;
export const REPORT_DIR = `${CACHE_DIR}/reports`;
export const WORKSPACE_MANIFEST = 'workspace.json';
export const MAX_MATCHES = 12;
export const MAX_LINE_LENGTH = 200;
export const DEFAULT_TIMEOUT_MS = 600_000;
export const MAX_STOP_BLOCKS = 3;

// Files that `ws.mjs kit sync` copies from the kit home into every repository.
export const KIT_FILES = [
  'scripts/agent/lib/agent-core.mjs',
  'scripts/agent/agent-context.mjs',
  'scripts/agent/agent-verify.mjs',
  'scripts/agent/agent-hook.mjs',
  'scripts/agent/ws.mjs',
  'docs/agent/ORG_RULES.md',
  'docs/agent/WORKFLOW.md',
  '.claude/settings.json',
  '.claude/agents/review-boundaries.md',
  '.claude/agents/review-scope.md',
  '.claude/agents/review-tests.md',
  '.claude/agents/review-docs.md',
  '.claude/agents/review-seam.md',
  '.claude/skills/delegate/SKILL.md',
];

// Orchestration and dependency files no task changes by accident. A contract
// releases one explicitly with `--unprotect <rule>`; a repo map can add more.
export const DEFAULT_PROTECTED = [
  'AGENTS.md',
  'CLAUDE.md',
  '.github/**',
  '.claude/**',
  '.agents/**',
  '.codex/**',
  '.zed/**',
  'scripts/agent/**',
  'docs/agent/**',
  'workspace.json',
  'skills-lock.json',
  '**/package.json',
  '**/package-lock.json',
  '**/pnpm-lock.yaml',
  '**/package.blood',
  '**/package.lock',
];

export const LENS_ORDER = ['boundaries', 'scope', 'tests', 'docs', 'seam'];

export const RISK_LENSES = {
  low: ['docs'],
  medium: ['boundaries', 'tests'],
  high: ['boundaries', 'scope', 'tests', 'docs'],
};

// Generic focus per lens. Repository-specific lines come from map.lenses.
export const LENSES = {
  boundaries: {
    title: 'Area boundaries and repository rules',
    focus: [
      'Check every changed line against the touched area rules from the map and the boundary described by its `uses` / `used by` notes.',
      'Flag code that moves responsibility across an area boundary, bypasses an area entry point or duplicates logic another area owns.',
      'Flag only concrete violations introduced by the diff. Style, naming and refactor preferences are out of scope.',
    ],
  },
  scope: {
    title: 'Scope, privacy and secrets',
    focus: [
      'No credentials, tokens, consumer keys, signing material or real student data in code, logs, reports, fixtures or cache payloads.',
      'No new outbound hosts, new dependencies, new stored or logged personal data, or deployment and production configuration changes unless the contract names them.',
      'Changes stay inside the contract allow list. The gate checks paths mechanically; flag semantic drift the path check cannot see.',
    ],
  },
  tests: {
    title: 'Test coverage and contract semantics',
    focus: [
      'Every behaviour change has a test in the area tests listed in the map, or a new test beside them.',
      'The test would fail without the change. Reason about the assertions, not just that a test exists.',
      'No weakening: deleted or loosened assertions, skipped tests, widened tolerances, or fixtures edited to match broken output.',
      'No live network calls, real accounts or real credentials in tests.',
    ],
  },
  docs: {
    title: 'Documentation and map drift',
    focus: [
      'docs/agent/map.json entry points, docs, tests, checks, uses and rules still match the code. New entry files or moved area boundaries must update it.',
      'Public API, seam and usage documentation changes when behaviour changes. Documentation claims match the code.',
      'AGENTS.md, docs/agent and .claude are orchestration files: flag edits there unless the contract names them.',
    ],
  },
  seam: {
    title: 'Seams between repositories',
    focus: [
      'The declared seam impact matches the diff: `additive` only adds fields, endpoints or optional parameters; anything removed, renamed, retyped or made required is `breaking`.',
      'A producer change updates the contract, its examples and its contract tests together.',
      'A consumer reads only what the pinned contract declares, and its copies changed only together with the seam lock.',
      'A breaking change without a recorded human decision is a blocker.',
    ],
  },
};

// --- command line -------------------------------------------------------------

export function parseArgs(argv) {
  const positional = [];
  const flags = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg.startsWith('--')) {
      const name = arg.slice(2);
      const next = argv[i + 1];
      if (next === undefined || next.startsWith('--')) flags[name] = [...(flags[name] || []), true];
      else {
        flags[name] = [...(flags[name] || []), next];
        i += 1;
      }
    } else positional.push(arg);
  }
  return { positional, flags };
}

export const flagOne = (flags, name) => {
  const values = flags[name];
  if (!values) return undefined;
  const value = values[values.length - 1];
  return value === true ? undefined : value;
};
export const flagMany = (flags, name) => (flags[name] || []).filter(value => value !== true);
export const flagHas = (flags, name) => Boolean(flags[name]);

// --- paths and rules --------------------------------------------------------

export function normalizeRel(value) {
  return String(value ?? '')
    .replaceAll('\\', '/')
    .replace(/^\.\//, '')
    .replace(/\/{2,}/g, '/')
    .replace(/\/$/, '');
}

function globToRegExp(rule) {
  let out = '';
  for (let i = 0; i < rule.length; i += 1) {
    const char = rule[i];
    if (char === '*') {
      if (rule[i + 1] === '*') {
        out += '(?:.*/)?';
        i += 1;
        if (rule[i + 1] === '/') i += 1;
        else out = `${out.slice(0, -'(?:.*/)?'.length)}.*`;
      } else {
        out += '[^/]*';
      }
    } else if (char === '?') {
      out += '[^/]';
    } else {
      out += char.replace(/[.+^${}()|[\]\\]/g, '\\$&');
    }
  }
  return new RegExp(`^${out}$`);
}

// A rule is an exact file, a directory prefix, or a glob with * / ** / ?.
// `**/x` matches `x` at the root too.
export function matchesRule(target, rule) {
  if (typeof target !== 'string' || typeof rule !== 'string') return false;
  const normalizedTarget = normalizeRel(target);
  const normalizedRule = normalizeRel(rule);
  if (!normalizedRule) return false;
  if (/[*?[\]]/.test(normalizedRule)) return globToRegExp(normalizedRule).test(normalizedTarget);
  return normalizedTarget === normalizedRule || normalizedTarget.startsWith(`${normalizedRule}/`);
}

export function secretPath(filePath) {
  const base = posix.basename(normalizeRel(filePath));
  if (/^\.(env|dev\.vars)(\..+)?$/.test(base)) return !base.endsWith('.example');
  if (/\.(pem|key|p12|pfx|keystore|mobileprovision|p8|cer)$/i.test(base)) return true;
  if (/^usos[-_.]?(token|tokens|credentials)(\..+)?$/i.test(base)) return true;
  return ['id_rsa', 'id_ed25519', '.netrc', 'credentials.json', 'auth.json'].includes(base);
}

export function sha256File(file) {
  return createHash('sha256').update(readFileSync(file)).digest('hex');
}

export function sha256Text(text) {
  return createHash('sha256').update(text).digest('hex');
}

// --- git --------------------------------------------------------------------

export function git(root, args, options = {}) {
  return spawnSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024, ...options });
}

export function gitTop(dir) {
  let probe = resolve(dir);
  while (!existsSync(probe) && dirname(probe) !== probe) probe = dirname(probe);
  if (existsSync(probe) && !statSync(probe).isDirectory()) probe = dirname(probe);
  const result = git(probe, ['rev-parse', '--show-toplevel']);
  return result.status === 0 ? result.stdout.trim() : null;
}

export function headSha(root, ref = 'HEAD') {
  const result = git(root, ['rev-parse', '--verify', `${ref}^{commit}`]);
  if (result.status !== 0) throw new Error(`Unknown git ref: ${ref}`);
  return result.stdout.trim();
}

export function changedFiles(root, base) {
  const diff = git(root, ['diff', '--name-only', '--no-renames', '-z', base]);
  if (diff.status !== 0) throw new Error(diff.stderr.trim() || `Cannot diff against ${base}`);
  const tracked = diff.stdout.split('\0').filter(Boolean);
  const others = git(root, ['ls-files', '--others', '--exclude-standard', '-z']);
  const untracked = others.status === 0 ? others.stdout.split('\0').filter(Boolean) : [];
  return [...new Set([...tracked, ...untracked].map(normalizeRel))].sort();
}

// --- map --------------------------------------------------------------------

export function loadMap(root = REPO_ROOT) {
  const file = join(root, MAP_FILE);
  if (!existsSync(file)) throw new Error(`No ${MAP_FILE} in ${root}.`);
  const map = JSON.parse(readFileSync(file, 'utf8'));
  map.areas ??= {};
  map.checks ??= {};
  map.lenses ??= {};
  map.seams ??= {};
  map.seams.consumes ??= {};
  map.seams.produces ??= {};
  map.protect ??= [];
  for (const area of Object.values(map.areas)) {
    area.paths ??= [];
    area.entry ??= [];
    area.docs ??= [];
    area.tests ??= [];
    area.checks ??= [];
    area.uses ??= {};
    area.rules ??= [];
  }
  return map;
}

export function resolveArea(areas, input) {
  const inputPath = normalizeRel(input);
  if (Object.hasOwn(areas, inputPath)) return { name: inputPath, paths: areas[inputPath].paths };
  const name = areaForPath(areas, inputPath);
  if (!name) throw new Error(`Unknown area or path: ${input}. Run agent-context.mjs to list areas.`);
  return { name, paths: [inputPath] };
}

// A nested area such as src/core takes precedence over src.
export function areaForPath(areas, filePath) {
  const path = normalizeRel(filePath);
  const owner = Object.entries(areas)
    .flatMap(([name, area]) => area.paths.map(prefix => ({ name, prefix: normalizeRel(prefix) })))
    .filter(({ prefix }) => path === prefix || path.startsWith(`${prefix}/`))
    .sort((a, b) => b.prefix.length - a.prefix.length)[0];
  return owner ? owner.name : null;
}

export function seamPaths(map) {
  const paths = [];
  for (const seam of Object.values(map.seams.consumes)) {
    if (seam.dir) paths.push(seam.dir);
    if (seam.lock) paths.push(seam.lock);
  }
  for (const seam of Object.values(map.seams.produces)) paths.push(...(seam.paths || []));
  return paths.map(normalizeRel);
}

export function touchesSeam(map, files) {
  const rules = seamPaths(map);
  return files.some(file => rules.some(rule => matchesRule(file, rule)));
}

export function lensesForAreas(map, names, files = []) {
  const chosen = new Set();
  for (const name of names) {
    const risk = map.areas[name]?.risk ?? 'medium';
    for (const lens of RISK_LENSES[risk] ?? RISK_LENSES.medium) chosen.add(lens);
  }
  if (!names.length) for (const lens of RISK_LENSES.medium) chosen.add(lens);
  for (const lens of map.alwaysLenses || []) chosen.add(lens);
  if (touchesSeam(map, files)) chosen.add('seam');
  return LENS_ORDER.filter(lens => chosen.has(lens));
}

export function contextLines(map, name) {
  const { areas } = map;
  const area = areas[name];
  const lines = [`# ${map.repo || 'repo'}:${name}`, area.summary];
  if (area.risk) lines.push(`Risk: ${area.risk} — review lenses: ${lensesForAreas(map, [name]).join(', ')}`);
  lines.push(`Entry points: ${area.entry.join(', ') || 'none'}`);
  if (area.docs.length) lines.push(`Docs: ${area.docs.join(', ')}`);
  if (area.tests.length) lines.push(`Tests: ${area.tests.join(', ')}`);
  if (area.checks.length) {
    lines.push(`Checks: ${area.checks.map(check => `${check} (${map.checks[check]?.run ?? '?'})`).join('; ')}`);
  }
  for (const [neighbor, relation] of Object.entries(area.uses)) lines.push(`Uses ${neighbor}: ${relation}`);
  for (const [neighbor, consumer] of Object.entries(areas)) {
    if (Object.hasOwn(consumer.uses, name)) lines.push(`Used by ${neighbor}: ${consumer.uses[name]}`);
  }
  for (const rule of area.rules) lines.push(`Rule: ${rule}`);
  return lines;
}

export function findText(root, map, text, scope) {
  if (!text.trim() || /[\r\n]/.test(text) || text.length > 120) {
    throw new Error('Search needs one line of text, up to 120 characters.');
  }
  const paths = resolveArea(map.areas, scope).paths;
  const result = git(root, [
    'grep', '--no-color', '--no-textconv', '--no-recurse-submodules', '-n', '-I', '-F', '-m', '4', '-e', text, '--',
    ...paths.map(path => `:(literal)${path}`),
    ':(exclude,glob)**/.env*', ':(exclude,glob)**/.dev.vars*',
    ':(exclude,glob)**/package-lock.json', ':(exclude,glob)**/pnpm-lock.yaml', ':(exclude,glob)**/package.lock',
  ]);
  if (result.error) throw result.error;
  if (result.status === 1) return ['No tracked source matches in this scope. Check new files directly.'];
  if (result.status !== 0) throw new Error(result.stderr.trim() || 'Git search failed.');
  const lines = result.stdout.trimEnd().split('\n');
  const output = lines.slice(0, MAX_MATCHES)
    .map(line => (line.length > MAX_LINE_LENGTH ? `${line.slice(0, MAX_LINE_LENGTH - 1)}…` : line));
  if (lines.length > MAX_MATCHES) output.push('More matches exist. Search a narrower path.');
  return output;
}

export function checkMap(root = REPO_ROOT, map = loadMap(root)) {
  const errors = [];
  if (map.version !== 2) errors.push('map version must be 2');
  for (const [name, check] of Object.entries(map.checks)) {
    if (!check || typeof check.run !== 'string' || !check.run.trim()) errors.push(`check ${name}: needs a run command`);
    if (check?.host !== undefined && !['any', 'mac'].includes(check.host)) errors.push(`check ${name}: host must be any or mac`);
  }
  for (const [name, area] of Object.entries(map.areas)) {
    if (!area.paths.length) errors.push(`${name}: needs at least one path`);
    for (const path of [...area.paths, ...area.entry, ...area.docs, ...area.tests]) {
      if (!existsSync(join(root, path))) errors.push(`${name}: missing path ${path}`);
    }
    for (const check of area.checks) {
      if (!Object.hasOwn(map.checks, check)) errors.push(`${name}: unknown check ${check}`);
    }
    for (const neighbor of Object.keys(area.uses)) {
      if (neighbor === name || !Object.hasOwn(map.areas, neighbor)) errors.push(`${name}: invalid neighbor ${neighbor}`);
    }
    if (area.risk !== undefined && !Object.hasOwn(RISK_LENSES, area.risk)) errors.push(`${name}: invalid risk ${area.risk}`);
  }
  for (const lens of Object.keys(map.lenses)) {
    if (!Object.hasOwn(LENSES, lens)) errors.push(`lenses: unknown lens ${lens}`);
  }
  for (const [seam, spec] of Object.entries(map.seams.produces)) {
    for (const path of spec.paths || []) {
      if (!existsSync(join(root, path))) errors.push(`seam ${seam}: missing produced path ${path}`);
    }
  }
  return errors;
}

// --- kit lock -----------------------------------------------------------------

export function kitStatus(root = REPO_ROOT, map = loadMap(root)) {
  if (map.kitHome) return { ok: true, home: true, problems: [] };
  const lockFile = join(root, KIT_LOCK);
  if (!existsSync(lockFile)) return { ok: false, home: false, problems: [`missing ${KIT_LOCK}; run ws.mjs kit sync`] };
  const lock = JSON.parse(readFileSync(lockFile, 'utf8'));
  const problems = [];
  for (const [path, hash] of Object.entries(lock.files || {})) {
    const file = join(root, path);
    if (!existsSync(file)) problems.push(`${path}: missing`);
    else if (sha256File(file) !== hash) problems.push(`${path}: edited in place (hash differs from kit.lock)`);
  }
  return { ok: problems.length === 0, home: false, lock, problems };
}

// --- workspace -----------------------------------------------------------------

// The workspace is the folder holding every checkout; the kit home checkout
// sits in it as `.github/` and holds workspace.json.
export function findWorkspace(start = REPO_ROOT) {
  const explicit = process.env.USIOS_WORKSPACE;
  const candidates = [];
  if (explicit) candidates.push(resolve(explicit));
  let dir = resolve(start);
  for (let i = 0; i < 4; i += 1) {
    candidates.push(dir);
    const up = dirname(dir);
    if (up === dir) break;
    dir = up;
  }
  for (const candidate of candidates) {
    const manifest = join(candidate, '.github', WORKSPACE_MANIFEST);
    if (existsSync(manifest)) {
      return { dir: candidate, manifestFile: manifest, manifest: JSON.parse(readFileSync(manifest, 'utf8')) };
    }
  }
  return null;
}

export function repoDir(workspace, name) {
  const repo = workspace.manifest.repos?.[name];
  if (!repo) throw new Error(`Unknown repo in workspace.json: ${name}`);
  return join(workspace.dir, repo.dir || name);
}

export function repoNameForRoot(workspace, root) {
  if (!workspace) return null;
  const target = resolve(root);
  for (const name of Object.keys(workspace.manifest.repos || {})) {
    if (resolve(repoDir(workspace, name)) === target) return name;
  }
  return null;
}

// --- seams --------------------------------------------------------------------

function seamLock(root, spec) {
  const file = join(root, spec.lock);
  if (!existsSync(file)) return null;
  return JSON.parse(readFileSync(file, 'utf8'));
}

// Check every seam this repository consumes. Local integrity always; the
// producer side when its checkout is in the workspace; `final` also requires
// the pinned commit to be on the producer's default branch and no
// development-only pins.
export function checkSeams(root = REPO_ROOT, map = loadMap(root), { final = false, workspace = findWorkspace(root) } = {}) {
  const problems = [];
  const notes = [];
  for (const [name, spec] of Object.entries(map.seams.consumes)) {
    if (spec.kind === 'npm') {
      const manifest = join(root, spec.manifest || 'package.json');
      if (!existsSync(manifest)) {
        if (spec.optional && !final) notes.push(`${name}: no ${spec.manifest || 'package.json'} yet`);
        else problems.push(`${name}: missing ${spec.manifest || 'package.json'}`);
        continue;
      }
      const pkg = JSON.parse(readFileSync(manifest, 'utf8'));
      const range = pkg.dependencies?.[spec.package] ?? pkg.devDependencies?.[spec.package];
      if (!range) {
        problems.push(`${name}: ${spec.package} is not a dependency`);
      } else if (final && /^(file:|link:|git\+|github:|\.|\/)/.test(range)) {
        problems.push(`${name}: ${spec.package} is pinned to ${range}; land only on a published version`);
      } else {
        notes.push(`${name}: ${spec.package}@${range}`);
      }
      continue;
    }
    const lock = seamLock(root, spec);
    if (!lock) {
      if (spec.optional && !final) notes.push(`${name}: not pinned yet`);
      else problems.push(`${name}: missing lock ${spec.lock}; run ws.mjs seam pin ${name}`);
      continue;
    }
    for (const [producerPath, entry] of Object.entries(lock.files || {})) {
      const copy = join(root, entry.copy);
      if (!existsSync(copy)) problems.push(`${name}: missing copy ${entry.copy}`);
      else if (sha256File(copy) !== entry.sha256) problems.push(`${name}: ${entry.copy} differs from the lock`);
      void producerPath;
    }
    if (!workspace || !lock.producer) {
      if (final) problems.push(`${name}: producer checkout not available, cannot confirm ${lock.commit}`);
      else notes.push(`${name}: producer not in workspace, local copy checked only`);
      continue;
    }
    let producerRoot;
    try {
      producerRoot = repoDir(workspace, lock.producer);
    } catch (error) {
      problems.push(`${name}: ${error.message}`);
      continue;
    }
    if (!existsSync(producerRoot)) {
      if (final) problems.push(`${name}: producer checkout ${producerRoot} missing`);
      else notes.push(`${name}: producer checkout missing, local copy checked only`);
      continue;
    }
    if (git(producerRoot, ['cat-file', '-e', `${lock.commit}^{commit}`]).status !== 0) {
      problems.push(`${name}: pinned commit ${lock.commit} not found in ${lock.producer}`);
      continue;
    }
    for (const [producerPath, entry] of Object.entries(lock.files || {})) {
      const shown = git(producerRoot, ['show', `${lock.commit}:${producerPath}`]);
      if (shown.status !== 0) problems.push(`${name}: ${producerPath} missing at ${lock.commit.slice(0, 12)}`);
      else if (sha256Text(shown.stdout) !== entry.sha256) problems.push(`${name}: ${producerPath} at ${lock.commit.slice(0, 12)} differs from the lock`);
    }
    if (final) {
      const branch = workspace.manifest.repos[lock.producer]?.defaultBranch || 'main';
      const refs = [`origin/${branch}`, branch];
      const onDefault = refs.some(ref => git(producerRoot, ['merge-base', '--is-ancestor', lock.commit, ref]).status === 0);
      if (!onDefault) problems.push(`${name}: ${lock.commit.slice(0, 12)} is not on ${lock.producer}'s ${branch} yet`);
    }
  }
  return { ok: problems.length === 0, problems, notes };
}

export function pinSeam({ workspace, seam, consumer, commit = 'HEAD' }) {
  const spec = workspace.manifest.seams?.[seam];
  if (!spec) throw new Error(`Unknown seam in workspace.json: ${seam}`);
  if (!(spec.consumers || []).includes(consumer)) throw new Error(`${consumer} does not consume ${seam}`);
  const producerRoot = repoDir(workspace, spec.producer);
  const consumerRoot = repoDir(workspace, consumer);
  const producerMap = loadMap(producerRoot);
  const consumerMap = loadMap(consumerRoot);
  const produced = producerMap.seams.produces[seam];
  const consumed = consumerMap.seams.consumes[seam];
  if (!produced?.paths?.length) throw new Error(`${spec.producer} map produces no paths for ${seam}`);
  if (!consumed?.dir || !consumed?.lock) throw new Error(`${consumer} map needs seams.consumes.${seam}.dir and .lock`);
  const sha = headSha(producerRoot, commit);
  const files = {};
  for (const producerPath of produced.paths) {
    const listed = git(producerRoot, ['ls-tree', '-r', '--name-only', sha, '--', producerPath]);
    const paths = listed.stdout.split('\n').filter(Boolean);
    if (!paths.length) throw new Error(`${producerPath} not found at ${sha.slice(0, 12)}`);
    for (const path of paths) {
      const shown = git(producerRoot, ['show', `${sha}:${path}`]);
      const relative = normalizeRel(path).startsWith(`${normalizeRel(producerPath)}/`)
        ? normalizeRel(path).slice(normalizeRel(producerPath).length + 1)
        : posix.basename(path);
      const copy = normalizeRel(`${consumed.dir}/${relative}`);
      mkdirSync(dirname(join(consumerRoot, copy)), { recursive: true });
      writeFileSync(join(consumerRoot, copy), shown.stdout);
      files[path] = { copy, sha256: sha256Text(shown.stdout) };
    }
  }
  const lock = { version: 1, seam, producer: spec.producer, commit: sha, pinnedAt: new Date().toISOString(), files };
  mkdirSync(dirname(join(consumerRoot, consumed.lock)), { recursive: true });
  writeFileSync(join(consumerRoot, consumed.lock), `${JSON.stringify(lock, null, 2)}\n`);
  return lock;
}

// --- toolchain ----------------------------------------------------------------

export function checkToolchain(map) {
  const problems = [];
  const notes = [];
  const wants = map.toolchain || {};
  if (wants.node) {
    const major = Number(process.versions.node.split('.')[0]);
    const need = Number(String(wants.node).replace(/[^0-9]/g, ''));
    if (major < need) problems.push(`node ${process.versions.node} is older than ${wants.node}`);
    else notes.push(`node ${process.versions.node}`);
  }
  if (wants.blood) {
    const result = spawnSync(process.env.BLOOD || 'blood', ['--version'], { encoding: 'utf8' });
    if (result.error || result.status !== 0) {
      problems.push(`blood ${wants.blood} required but \`blood --version\` failed`);
    } else {
      const found = (result.stdout.match(/\d+\.\d+\.\d+/) || [])[0];
      if (found !== wants.blood) problems.push(`blood ${found || 'unknown'} installed, map pins ${wants.blood}`);
      else notes.push(`blood ${found}`);
    }
  }
  return { ok: problems.length === 0, problems, notes };
}

// --- contracts ----------------------------------------------------------------

export function contractPath(root = REPO_ROOT) {
  return join(root, CONTRACT_FILE);
}

export function loadContract(root = REPO_ROOT, explicit) {
  const file = explicit || process.env.AGENT_CONTRACT || contractPath(root);
  if (!existsSync(file)) return null;
  return { contract: JSON.parse(readFileSync(file, 'utf8')), file, root };
}

export function validateContract(contract, map) {
  const errors = [];
  if (!contract || typeof contract !== 'object') return ['Contract is not an object.'];
  if (contract.version !== 2) errors.push('Contract version must be 2.');
  if (!contract.id || !/^[a-z0-9][a-z0-9-]*$/.test(contract.id)) errors.push('Contract id must be a lowercase slug.');
  if (!contract.task) errors.push('Contract needs a task description.');
  if (!Array.isArray(contract.allow) || !contract.allow.length) errors.push('Contract needs at least one allow rule.');
  if (!Array.isArray(contract.protect)) errors.push('Contract protect must be an array.');
  if (!Array.isArray(contract.criteria)) errors.push('Contract criteria must be an array.');
  for (const area of contract.areas || []) {
    if (!Object.hasOwn(map.areas, area)) errors.push(`Unknown contract area: ${area}`);
  }
  for (const check of contract.checks || []) {
    if (!Object.hasOwn(map.checks, check)) errors.push(`Unknown contract check: ${check}`);
  }
  if (contract.base && !/^[0-9a-f]{7,40}$/.test(contract.base)) errors.push('Contract base must be a commit hash.');
  return errors;
}

function slugify(text) {
  const slug = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, '');
  return slug || 'task';
}

export function archiveActive(root) {
  const active = contractPath(root);
  if (!existsSync(active)) return null;
  const current = JSON.parse(readFileSync(active, 'utf8'));
  const dir = join(root, REPORT_DIR);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, `closed-${current.id}.json`), `${JSON.stringify({
    contract: current,
    closedAt: new Date().toISOString(),
    report: loadReport(root, current.id),
  }, null, 2)}\n`);
  rmSync(active);
  return current;
}

export function createContract(root, options) {
  const map = loadMap(root);
  const {
    task, areas: areaNames = [], allow: extraAllow = [], checks = [], criteria = [], unprotect = [],
    id, base, force = false, changeset = null, step = null, agent = null, kind = null,
  } = options;
  if (!task) throw new Error('create needs --task "what the delegate should do".');
  for (const name of areaNames) {
    if (!Object.hasOwn(map.areas, name)) throw new Error(`Unknown area: ${name}`);
  }
  const allow = [];
  for (const name of areaNames) for (const path of map.areas[name].paths) if (!allow.includes(normalizeRel(path))) allow.push(normalizeRel(path));
  for (const path of extraAllow) {
    const normalized = normalizeRel(path);
    if (normalized && !allow.includes(normalized)) allow.push(normalized);
  }
  if (!allow.length) throw new Error('create needs --area AREA or at least one --allow PATH.');

  const releases = unprotect.map(normalizeRel);
  const protect = [...DEFAULT_PROTECTED, ...map.protect].filter(rule => !releases.some(pattern => (
    rule === pattern || matchesRule(rule, pattern) || matchesRule(pattern, rule)
  )));
  const conflicts = [];
  for (const allowRule of allow) {
    for (const protectRule of protect) {
      if (matchesRule(protectRule, allowRule) || matchesRule(allowRule, protectRule)) conflicts.push({ allowRule, protectRule });
    }
  }
  if (conflicts.length) {
    const lines = conflicts.map(({ allowRule, protectRule }) => `  ${allowRule} overlaps protected ${protectRule}`);
    throw new Error(`Allow list overlaps protected files. Release explicitly with --unprotect:\n${lines.join('\n')}`);
  }
  for (const check of checks) {
    if (!Object.hasOwn(map.checks, check)) throw new Error(`Unknown check in --checks: ${check}`);
  }
  const parsedCriteria = criteria.map(spec => {
    if (typeof spec === 'object') return spec;
    const host = spec.startsWith('mac:') ? 'mac' : 'any';
    const body = host === 'mac' ? spec.slice(4) : spec;
    const index = body.indexOf('=');
    if (index <= 0 || index === body.length - 1) throw new Error(`--criterion must look like id=command: ${spec}`);
    return { id: body.slice(0, index).trim(), run: body.slice(index + 1).trim(), host };
  });

  const inferredAreas = new Set(areaNames);
  if (!inferredAreas.size) for (const rule of allow) { const area = areaForPath(map.areas, rule); if (area) inferredAreas.add(area); }

  const contractId = id || slugify(task);
  if (!/^[a-z0-9][a-z0-9-]*$/.test(contractId)) throw new Error(`Invalid --id: ${contractId} (use lowercase letters, digits, hyphens).`);

  const active = contractPath(root);
  if (existsSync(active)) {
    if (!force) throw new Error(`An active contract exists at ${active}. Close it with "close" or pass --force.`);
    archiveActive(root);
  }

  const contract = {
    version: 2,
    id: contractId,
    task,
    repo: map.repo || null,
    areas: [...inferredAreas],
    base: headSha(root, base || 'HEAD'),
    createdAt: new Date().toISOString(),
    allow,
    protect,
    checks,
    criteria: parsedCriteria,
    reviewers: lensesForAreas(map, [...inferredAreas], allow),
    changeset,
    step,
    agent,
    kind,
    status: 'active',
  };
  const errors = validateContract(contract, map);
  if (errors.length) throw new Error(errors.join('\n'));
  mkdirSync(dirname(active), { recursive: true });
  writeFileSync(active, `${JSON.stringify(contract, null, 2)}\n`);
  return contract;
}

export function evaluateScope(contract, files) {
  const violations = [];
  for (const file of files) {
    const path = normalizeRel(file);
    const protectedRule = (contract.protect || []).find(rule => matchesRule(path, rule));
    const allowed = (contract.allow || []).some(rule => matchesRule(path, rule));
    if (!allowed) violations.push({ path, reason: protectedRule ? `protected path (${protectedRule})` : 'outside contract allow list' });
    else if (protectedRule) violations.push({ path, reason: `protected path (${protectedRule})` });
  }
  return { ok: violations.length === 0, violations };
}

// --- gate -----------------------------------------------------------------------

export function runCommand(command, { cwd, timeoutMs = DEFAULT_TIMEOUT_MS } = {}) {
  const started = Date.now();
  const result = spawnSync('/bin/sh', ['-c', command], { cwd, encoding: 'utf8', timeout: timeoutMs, maxBuffer: 32 * 1024 * 1024 });
  const durationMs = Date.now() - started;
  const output = `${result.stdout || ''}${result.stderr || ''}`;
  const tail = output.length > 4000 ? output.slice(-4000) : output;
  let exitCode = result.status;
  if (result.error) exitCode = result.error.code === 'ETIMEDOUT' ? 124 : 1;
  return { exitCode: exitCode ?? 1, durationMs, tail: tail.trimEnd() };
}

export function isMac() {
  return (process.env.AGENT_HOST || process.platform) === 'darwin' || process.env.AGENT_HOST === 'mac';
}

export function effectiveChecks(contract, map, touchedAreas, full = false) {
  const plan = [{ name: 'kit', builtin: true }, { name: 'map', builtin: true }];
  if (map.toolchain && Object.keys(map.toolchain).length) plan.push({ name: 'toolchain', builtin: true });
  if (Object.keys(map.seams.consumes).length) plan.push({ name: 'seams', builtin: true });
  const names = [];
  const add = name => { if (name && !names.includes(name)) names.push(name); };
  if (full) {
    for (const name of Object.keys(map.checks)) add(name);
  } else if (Array.isArray(contract.checks) && contract.checks.length) {
    for (const name of contract.checks) add(name);
  } else {
    const scope = touchedAreas.length ? touchedAreas : (contract.areas || []);
    for (const area of scope) for (const name of map.areas[area]?.checks || []) add(name);
  }
  for (const name of names) {
    const check = map.checks[name];
    plan.push({ name, command: check.run, host: check.host || 'any', cwd: check.cwd });
  }
  return plan;
}

function runBuiltin(name, root, map, { final }) {
  const started = Date.now();
  let result;
  if (name === 'kit') {
    const status = kitStatus(root, map);
    result = { ok: status.ok, lines: status.home ? ['kit home: canonical copy'] : (status.problems.length ? status.problems : ['kit copy matches kit.lock']) };
  } else if (name === 'map') {
    const errors = checkMap(root, map);
    result = { ok: errors.length === 0, lines: errors.length ? errors : [`${Object.keys(map.areas).length} areas checked`] };
  } else if (name === 'toolchain') {
    const status = checkToolchain(map);
    result = { ok: status.ok, lines: [...status.problems, ...status.notes] };
  } else if (name === 'seams') {
    const status = checkSeams(root, map, { final });
    result = { ok: status.ok, lines: [...status.problems, ...status.notes] };
  } else {
    throw new Error(`Unknown builtin check ${name}`);
  }
  return { exitCode: result.ok ? 0 : 1, durationMs: Date.now() - started, tail: result.lines.join('\n') };
}

export function verifyContract({ root = REPO_ROOT, contract, full = false, final = false, timeoutMs = DEFAULT_TIMEOUT_MS, runChecks = true }) {
  const map = loadMap(root);
  const files = changedFiles(root, contract.base);
  const scope = evaluateScope(contract, files);
  const touchedAreas = [...new Set(files.map(file => areaForPath(map.areas, file)).filter(Boolean))].sort();
  const reviewPlan = lensesForAreas(map, touchedAreas.length ? touchedAreas : (contract.areas || []), files);
  const plan = effectiveChecks(contract, map, touchedAreas, full);
  const mac = isMac();

  const checks = [];
  if (runChecks) {
    for (const item of plan) {
      if (item.builtin) {
        const result = runBuiltin(item.name, root, map, { final });
        checks.push({ name: item.name, command: `builtin:${item.name}`, host: 'any', status: result.exitCode === 0 ? 'pass' : 'fail', ...result });
      } else if (item.host === 'mac' && !mac) {
        checks.push({ name: item.name, command: item.command, host: 'mac', status: 'pending-mac', exitCode: null, durationMs: 0, tail: '' });
      } else {
        const result = runCommand(item.command, { cwd: item.cwd ? resolve(root, item.cwd) : root, timeoutMs });
        checks.push({ name: item.name, command: item.command, host: item.host, status: result.exitCode === 0 ? 'pass' : 'fail', ...result });
      }
    }
  }

  const criteria = [];
  if (runChecks) {
    for (const criterion of contract.criteria || []) {
      if (criterion.host === 'mac' && !mac) {
        criteria.push({ id: criterion.id, run: criterion.run, host: 'mac', status: 'pending-mac', exitCode: null, durationMs: 0, tail: '' });
        continue;
      }
      const cwd = criterion.cwd ? resolve(root, criterion.cwd) : root;
      const result = runCommand(criterion.run, { cwd, timeoutMs });
      criteria.push({ id: criterion.id, run: criterion.run, host: criterion.host || 'any', status: result.exitCode === 0 ? 'pass' : 'fail', ...result });
    }
  }

  const failures = [];
  if (!scope.ok) failures.push(`scope: ${scope.violations.map(v => `${v.path} (${v.reason})`).join('; ')}`);
  for (const check of checks) if (check.status === 'fail') failures.push(`check ${check.name} failed (exit ${check.exitCode})`);
  for (const criterion of criteria) if (criterion.status === 'fail') failures.push(`criterion ${criterion.id} failed (exit ${criterion.exitCode})`);
  const pending = [...checks.filter(c => c.status === 'pending-mac').map(c => `check ${c.name}`), ...criteria.filter(c => c.status === 'pending-mac').map(c => `criterion ${c.id}`)];
  if (final && pending.length) failures.push(`final: needs a Mac run for ${pending.join(', ')}`);

  let verdict = 'pass';
  if (failures.length) verdict = 'fail';
  else if (pending.length) verdict = 'pass-pending-mac';

  return {
    contractId: contract.id,
    task: contract.task,
    repo: contract.repo,
    changeset: contract.changeset,
    step: contract.step,
    base: contract.base,
    host: mac ? 'mac' : process.platform,
    final,
    verifiedAt: new Date().toISOString(),
    changedFiles: files,
    touchedAreas,
    scope,
    checks,
    criteria,
    pending,
    reviewPlan,
    failures,
    verdict,
  };
}

export function passed(report) {
  return report.verdict === 'pass' || report.verdict === 'pass-pending-mac';
}

export function signatureOf(report) {
  return [...report.failures].sort().join('|');
}

export function reportPath(root, id) {
  return join(root, REPORT_DIR, `verify-${id}.json`);
}

export function loadReport(root, id) {
  const file = reportPath(root, id);
  if (!existsSync(file)) return null;
  try {
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch {
    return null;
  }
}

export function saveReport(root, report) {
  const dir = join(root, REPORT_DIR);
  mkdirSync(dir, { recursive: true });
  const file = reportPath(root, report.contractId);
  writeFileSync(file, `${JSON.stringify(report, null, 2)}\n`);
  appendFileSync(join(dir, `history-${report.contractId}.jsonl`), `${JSON.stringify({
    at: report.verifiedAt, verdict: report.verdict, failures: report.failures.length, host: report.host, final: report.final,
  })}\n`);
  return file;
}

function readJsonl(file) {
  if (!existsSync(file)) return [];
  return readFileSync(file, 'utf8').split('\n').filter(Boolean).map(line => {
    try { return JSON.parse(line); } catch { return null; }
  }).filter(Boolean);
}

export function formatReport(report) {
  const lines = [];
  lines.push(`Contract: ${report.contractId} — ${report.task}`);
  if (report.changeset) lines.push(`Changeset: ${report.changeset} step ${report.step}`);
  lines.push(`Host: ${report.host}${report.final ? ' (final)' : ''}`);
  lines.push(`Changed files (${report.changedFiles.length}): ${report.changedFiles.join(', ') || 'none'}`);
  if (report.touchedAreas.length) lines.push(`Touched areas: ${report.touchedAreas.join(', ')}`);
  lines.push(report.scope.ok ? 'Scope: clean' : `Scope: ${report.scope.violations.length} violation(s)`);
  for (const violation of report.scope.violations) lines.push(`  - ${violation.path}: ${violation.reason}`);
  if (report.checks.length) {
    lines.push('Checks:');
    for (const check of report.checks) {
      lines.push(`  [${check.status}] ${check.name} — ${check.command} (${check.durationMs}ms)`);
      if (check.status === 'fail' && check.tail) lines.push(indent(check.tail));
    }
  }
  if (report.criteria.length) {
    lines.push('Criteria:');
    for (const criterion of report.criteria) {
      lines.push(`  [${criterion.status}] ${criterion.id} — ${criterion.run} (${criterion.durationMs}ms)`);
      if (criterion.status === 'fail' && criterion.tail) lines.push(indent(criterion.tail));
    }
  }
  lines.push(`Verdict: ${report.verdict.toUpperCase()}`);
  if (report.pending?.length) lines.push(`Pending a Mac run: ${report.pending.join(', ')}`);
  if (report.reviewPlan?.length) lines.push(`Review plan: ${report.reviewPlan.join(', ')}`);
  return lines.join('\n');
}

function indent(text) {
  return text.split('\n').map(line => `    ${line}`).join('\n');
}

function bounded(text, limit, note) {
  if (text.length <= limit) return text;
  return `${text.slice(0, limit)}\n${note} (${text.length - limit} more characters)`;
}

// --- briefs ---------------------------------------------------------------------

function diffSection(root, contract, files) {
  const lines = ['## Changed diff'];
  const stat = git(root, ['diff', '--no-renames', '--stat', contract.base]).stdout.trimEnd();
  if (stat) lines.push('```text', stat, '```');
  const patch = git(root, ['diff', '--no-renames', contract.base]).stdout;
  lines.push(...(patch.trim() ? ['```diff', bounded(patch.trimEnd(), 40000, '[diff truncated]'), '```'] : ['No tracked diff.']));
  const untracked = files.filter(file => git(root, ['ls-files', '--error-unmatch', '--', file]).status !== 0);
  if (untracked.length) {
    lines.push('', '## Untracked changed files');
    for (const file of untracked.slice(0, 10)) {
      let content = '';
      try { content = readFileSync(join(root, file), 'utf8'); } catch { content = ''; }
      if (content.includes('\0')) content = '[binary file]';
      lines.push('', `### ${file}`, '```text', bounded(content, 6000, '[file truncated]'), '```');
    }
    if (untracked.length > 10) lines.push('', `(${untracked.length - 10} more untracked files omitted)`);
  }
  return lines;
}

function seamSection(root, map) {
  const lines = [];
  for (const [name, spec] of Object.entries(map.seams.consumes)) {
    const lock = spec.lock ? seamLock(root, spec) : null;
    lines.push(`- consumes ${name}${lock ? ` pinned to ${lock.producer}@${lock.commit.slice(0, 12)}, copies in ${spec.dir}` : spec.kind === 'npm' ? ` via npm ${spec.package}` : ' (not pinned)'}`);
  }
  for (const [name, spec] of Object.entries(map.seams.produces)) lines.push(`- produces ${name}: ${(spec.paths || []).join(', ')}`);
  return lines;
}

export function buildBrief({ root = REPO_ROOT, contract, lens, report }) {
  if (!Object.hasOwn(LENSES, lens)) throw new Error(`Unknown lens: ${lens}. Use ${LENS_ORDER.join(', ')}.`);
  const map = loadMap(root);
  const files = changedFiles(root, contract.base);
  const touchedAreas = [...new Set(files.map(file => areaForPath(map.areas, file)).filter(Boolean))].sort();
  const contextAreas = touchedAreas.length ? touchedAreas : (contract.areas || []);
  const meta = LENSES[lens];

  const lines = [
    `# Review brief — lens: ${lens}`,
    `Repository: ${map.repo || 'unknown'}`,
    `Contract: ${contract.id}`,
    `Task: ${contract.task}`,
    `Area(s): ${(contract.areas || []).join(', ') || 'unspecified'}`,
  ];
  if (contract.changeset) lines.push(`Changeset: ${contract.changeset}, step ${contract.step}`);
  if (contract.seamImpact) lines.push(`Declared seam impact: ${contract.seamImpact}`);
  lines.push(`Changed files: ${files.join(', ') || 'none'}`, '', ...diffSection(root, contract, files));

  lines.push('', '## Area context');
  for (const name of contextAreas) {
    if (Object.hasOwn(map.areas, name)) lines.push('', '```text', ...contextLines(map, name), '```');
  }
  const seams = seamSection(root, map);
  if (seams.length) lines.push('', '## Seams', ...seams);
  if (report) lines.push('', '## Gate report', '```text', ...formatReport(report).split('\n'), '```');

  lines.push('', `## Lens focus — ${meta.title}`);
  for (const item of [...meta.focus, ...(map.lenses[lens] || [])]) lines.push(`- ${item}`);

  lines.push('', '## Output contract', 'Reply with one JSON object and nothing else:', '```json');
  lines.push(`{"lens":"${lens}","verdict":"pass|block","findings":[{"rule":"<short rule id>","file":"<repo-relative path>","line":<int>,"quote":"<exact text copied from the changed file>","severity":"blocker|fix|note","message":"<why it breaks the rule>"}]}`);
  lines.push('```');
  lines.push('- Every finding must quote text that appears in the changed file. The orchestrator drops findings it cannot anchor.');
  lines.push('- Only changed files and their direct neighbours are in scope. Do not report pre-existing issues.');
  lines.push('- Use verdict "block" only when at least one blocker exists. No style nits. At most 8 findings.');
  return lines.join('\n');
}

// A self-contained brief for a worker (a Claude subagent or Codex). It holds
// everything the worker needs and nothing of the orchestrator's reasoning.
export function buildWorkerBrief({ root = REPO_ROOT, contract }) {
  const map = loadMap(root);
  const lines = [
    `# Worker brief — ${map.repo || 'repo'}: ${contract.id}`,
    '',
    `Task: ${contract.task}`,
  ];
  if (contract.changeset) lines.push(`Changeset ${contract.changeset}, step ${contract.step}.`);
  lines.push('', '## You may edit only', ...contract.allow.map(rule => `- ${rule}`));
  lines.push('', 'Never edit protected files (AGENTS.md, docs/agent, scripts/agent, .claude, .codex, manifests, lockfiles) and never change scope to fit the work. If the contract is wrong, stop and report.');
  lines.push('Never read .env files or credentials. Tests use synthetic data only and make no live network calls.');
  lines.push('', '## Area context');
  for (const name of contract.areas || []) {
    if (Object.hasOwn(map.areas, name)) lines.push('', '```text', ...contextLines(map, name), '```');
  }
  const seams = seamSection(root, map);
  if (seams.length) lines.push('', '## Seams (read-only for you)', ...seams);
  lines.push('', '## Done means');
  lines.push('`node scripts/agent/agent-verify.mjs verify` exits 0 (or reports pass-pending-mac). It runs:');
  for (const item of effectiveChecks(contract, map, contract.areas || [])) {
    lines.push(`- ${item.name}${item.builtin ? ' (built in)' : `: ${item.command}${item.host === 'mac' ? ' (Mac only)' : ''}`}`);
  }
  for (const criterion of contract.criteria || []) lines.push(`- criterion ${criterion.id}: ${criterion.run}${criterion.host === 'mac' ? ' (Mac only)' : ''}`);
  lines.push('', 'Run the gate yourself before you hand back. Do not mark the task complete; the orchestrator re-runs the gate and decides.');
  lines.push('Hand back: a short summary of what changed and the final gate output. No other reasoning is needed.');
  return lines.join('\n');
}

// --- findings -------------------------------------------------------------------

export function checkFindings({ root = REPO_ROOT, contract, payload }) {
  const map = loadMap(root);
  if (!payload || typeof payload !== 'object') throw new Error('Findings payload must be a JSON object.');
  if (!Object.hasOwn(LENSES, payload.lens)) throw new Error(`Unknown lens: ${payload.lens}`);
  const files = new Set(changedFiles(root, contract.base).map(normalizeRel));
  const findings = Array.isArray(payload.findings) ? payload.findings : [];
  const textCache = new Map();
  const kept = [];
  const dropped = [];

  for (const finding of findings) {
    const file = normalizeRel(finding?.file);
    const quote = typeof finding?.quote === 'string' ? finding.quote.trim() : '';
    const severity = ['blocker', 'fix', 'note'].includes(finding?.severity) ? finding.severity : null;
    const reasons = [];
    if (!file || !files.has(file)) reasons.push('file is not in the changed files');
    if (!quote) reasons.push('missing quote');
    if (!severity) reasons.push('invalid severity');
    let text = '';
    if (file && files.has(file)) {
      if (!textCache.has(file)) {
        let content = '';
        try { content = readFileSync(join(root, file), 'utf8'); } catch { content = ''; }
        if (!content) content = git(root, ['show', `${contract.base}:${file}`]).stdout || '';
        textCache.set(file, content);
      }
      text = textCache.get(file);
    }
    if (quote && text && !text.includes(quote)) reasons.push('quote does not appear in the changed file');
    const normalized = { ...finding, file, quote, severity };
    if (reasons.length) dropped.push({ ...normalized, reasons });
    else kept.push(normalized);
  }

  const blockers = kept.filter(finding => finding.severity === 'blocker');
  const result = {
    lens: payload.lens,
    reviewer: payload.reviewer || null,
    claimedVerdict: payload.verdict,
    verdict: blockers.length ? 'block' : 'pass',
    kept,
    dropped,
    touchedAreas: [...new Set([...files].map(file => areaForPath(map.areas, file)).filter(Boolean))].sort(),
  };
  const dir = join(root, REPORT_DIR);
  mkdirSync(dir, { recursive: true });
  appendFileSync(join(dir, `findings-${contract.id}.jsonl`), `${JSON.stringify({
    at: new Date().toISOString(), lens: result.lens, reviewer: result.reviewer, verdict: result.verdict,
    kept: kept.length, dropped: dropped.length, blockers: blockers.length,
  })}\n`);
  return result;
}

// --- usage (ccusage) ------------------------------------------------------------

export const CCUSAGE = process.env.AGENT_CCUSAGE || 'npx -y ccusage@20';

// Token and cost totals for one or more agent sessions (Claude Code or Codex
// session ids), read by ccusage from the logs those tools already write.
// Offline pricing and no telemetry. Returns null when ccusage is unavailable.
export function fetchUsage(sessionIds, { command = CCUSAGE } = {}) {
  const totals = { inputTokens: 0, outputTokens: 0, cachedTokens: 0, totalTokens: 0, costUsd: 0, sessions: [] };
  for (const id of sessionIds) {
    if (!/^[A-Za-z0-9._:-]+$/.test(id)) throw new Error(`Invalid session id: ${id}`);
    const result = spawnSync('/bin/sh', ['-c', `${command} session --json --offline --id ${id}`], {
      encoding: 'utf8', timeout: 120_000, maxBuffer: 32 * 1024 * 1024,
      env: { ...process.env, CCUSAGE_TELEMETRY_DISABLED: '1', DO_NOT_TRACK: '1' },
    });
    if (result.status !== 0) return null;
    let data;
    try { data = JSON.parse(result.stdout); } catch { return null; }
    const t = data.totals || {};
    totals.inputTokens += t.inputTokens || 0;
    totals.outputTokens += t.outputTokens || 0;
    totals.cachedTokens += (t.cacheReadTokens || 0) + (t.cacheCreationTokens || 0);
    totals.totalTokens += t.totalTokens || 0;
    totals.costUsd += t.totalCost || 0;
    totals.sessions.push(id);
  }
  totals.costUsd = Math.round(totals.costUsd * 10000) / 10000;
  totals.source = 'ccusage';
  return totals;
}

// --- ledger ---------------------------------------------------------------------

export function ledgerFile(root = REPO_ROOT) {
  const workspace = findWorkspace(root);
  return workspace ? join(workspace.dir, CACHE_DIR, 'ledger.jsonl') : join(root, CACHE_DIR, 'ledger.jsonl');
}

export function ledgerRow(root, contract, usage = null) {
  const history = readJsonl(join(root, REPORT_DIR, `history-${contract.id}.jsonl`)).filter(row => !row.final);
  const findings = readJsonl(join(root, REPORT_DIR, `findings-${contract.id}.jsonl`));
  const report = loadReport(root, contract.id);
  const closedAt = new Date();
  return {
    at: closedAt.toISOString(),
    repo: contract.repo,
    contract: contract.id,
    changeset: contract.changeset,
    step: contract.step,
    kind: contract.kind || 'unspecified',
    agent: contract.agent || 'unspecified',
    areas: contract.areas,
    durationMs: closedAt - new Date(contract.createdAt),
    verifyRuns: history.length,
    firstVerdict: history[0]?.verdict ?? null,
    lastVerdict: report?.verdict ?? history.at(-1)?.verdict ?? null,
    revisionRounds: Math.max(0, history.filter(row => row.verdict === 'fail').length),
    stopBlocks: report?.stopBlocks ?? 0,
    findings: {
      kept: findings.reduce((sum, row) => sum + row.kept, 0),
      dropped: findings.reduce((sum, row) => sum + row.dropped, 0),
      blockers: findings.reduce((sum, row) => sum + row.blockers, 0),
    },
    usage,
  };
}

export function appendLedger(root, row) {
  const file = ledgerFile(root);
  mkdirSync(dirname(file), { recursive: true });
  appendFileSync(file, `${JSON.stringify(row)}\n`);
  return file;
}

export function readLedger(file) {
  return readJsonl(file);
}

// Defaults the router starts from; the ledger moves agents once it has data.
export const ROUTING = {
  minRows: 5,
  minFirstPass: 0.8,
  maxRevisionRounds: 1,
  // Cheapest first. Agents a task kind may use, before any ledger data.
  kinds: {
    read: ['codex:gpt-5.4-mini', 'claude:haiku', 'claude:sonnet'],
    mechanical: ['codex:gpt-5.4-mini', 'claude:sonnet'],
    tests: ['codex:gpt-5.4-mini', 'claude:sonnet'],
    triage: ['codex:gpt-5.4-mini', 'claude:haiku', 'claude:sonnet'],
    typescript: ['claude:sonnet', 'codex:gpt-5.4'],
    blood: ['claude:opus'],
    seam: ['claude:opus'],
    kit: ['claude:opus'],
    scope: ['claude:opus'],
  },
  pinned: ['blood', 'seam', 'kit', 'scope'],
};

export function route(rows, kind, { routing = ROUTING, avoid = [] } = {}) {
  const candidates = routing.kinds[kind];
  if (!candidates) throw new Error(`Unknown task kind: ${kind}. Use ${Object.keys(routing.kinds).join(', ')}.`);
  if (routing.pinned.includes(kind)) {
    return { kind, agent: candidates[0], reason: `${kind} work stays with the orchestrator tier`, stats: [] };
  }
  const usable = candidates.filter(agent => !avoid.some(prefix => agent.startsWith(prefix)));
  const pool = usable.length ? usable : candidates;
  const stats = pool.map(agent => {
    const mine = rows.filter(row => row.kind === kind && row.agent === agent && row.firstVerdict);
    const firstPass = mine.length ? mine.filter(row => row.firstVerdict !== 'fail').length / mine.length : null;
    const rounds = mine.length ? mine.reduce((sum, row) => sum + (row.revisionRounds || 0), 0) / mine.length : null;
    const tokens = mine.filter(row => row.usage?.totalTokens).map(row => row.usage.totalTokens);
    return { agent, rows: mine.length, firstPass, rounds, avgTokens: tokens.length ? Math.round(tokens.reduce((a, b) => a + b, 0) / tokens.length) : null };
  });
  const proven = stats.find(s => s.rows >= routing.minRows && s.firstPass >= routing.minFirstPass && s.rounds <= routing.maxRevisionRounds);
  if (proven) return { kind, agent: proven.agent, reason: `cheapest agent with ${Math.round(proven.firstPass * 100)}% first-pass over ${proven.rows} steps`, stats };
  const failing = stats.filter(s => s.rows >= routing.minRows && (s.firstPass < routing.minFirstPass || s.rounds > routing.maxRevisionRounds)).map(s => s.agent);
  const fallback = pool.find(agent => !failing.includes(agent)) || pool.at(-1);
  const reason = failing.length
    ? `skipped ${failing.join(', ')} (below ${Math.round(routing.minFirstPass * 100)}% first-pass or over ${routing.maxRevisionRounds} round)`
    : 'static default: not enough ledger data yet';
  return { kind, agent: fallback, reason, stats };
}

export function listReports(root = REPO_ROOT) {
  const dir = join(root, REPORT_DIR);
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter(name => name.endsWith('.json')).sort();
}
