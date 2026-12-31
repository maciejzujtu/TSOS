#!/usr/bin/env node
// Area context from docs/agent/map.json, so an agent reads one area instead of
// searching the whole repository.
//   node scripts/agent/agent-context.mjs               # list areas
//   node scripts/agent/agent-context.mjs core          # one area or a path
//   node scripts/agent/agent-context.mjs find TEXT AREA_OR_PATH
//   node scripts/agent/agent-context.mjs check         # map still matches the repo
import { REPO_ROOT, checkMap, contextLines, findText, loadMap, resolveArea } from './lib/agent-core.mjs';

const root = process.env.AGENT_ROOT || REPO_ROOT;
const usage = 'Usage: agent-context.mjs [AREA_OR_PATH | find TEXT AREA_OR_PATH | check]';

try {
  const map = loadMap(root);
  const [command = 'map', text, scope, ...rest] = process.argv.slice(2);
  if (command === 'map' && text === undefined) {
    console.log(`Repository: ${map.repo || 'unknown'}`);
    for (const [name, area] of Object.entries(map.areas)) console.log(`${name}: ${area.summary}`);
    console.log(`\n${usage}`);
  } else if (command === 'find' && text !== undefined && scope !== undefined && !rest.length) {
    for (const line of findText(root, map, text, scope)) console.log(line);
  } else if (command === 'check' && text === undefined) {
    const errors = checkMap(root, map);
    if (errors.length) throw new Error(errors.join('\n'));
    console.log(`Checked ${Object.keys(map.areas).length} areas, paths, neighbours and checks.`);
  } else if (text === undefined && command !== 'find') {
    const { name } = resolveArea(map.areas, command);
    for (const line of contextLines(map, name)) console.log(line);
  } else {
    throw new Error(usage);
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
