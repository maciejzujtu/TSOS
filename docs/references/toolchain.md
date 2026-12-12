# Toolchain and verification references

Verified from repository configuration and lockfile on 2026-12-12. These are project facts, not claims about latest upstream releases. Re-read the files after dependency or build changes.

| Concern | Current configuration | Source |
| --- | --- | --- |
| Package | `@maciejzuj/tsos` `0.5.0`, ESM; root export only | [package.json](../../package.json) |
| Runtime | Node.js `>=20`; CI selects Node 20; local setup observed Node `v22.16.0`, npm `11.19.1` | [package.json](../../package.json), [CI](../../.github/workflows/ci.yml) |
| TypeScript | Declared `^7.0.2`, locked `7.0.2` | [manifest](../../package.json), [lockfile](../../package-lock.json) |
| Test runner | `esno` declared `^4.8.0`, locked `4.8.0`; Node test/assert APIs | [manifest](../../package.json), [lockfile](../../package-lock.json) |
| Alias rewriter | `tsc-alias` declared `^1.9.2`, locked `1.9.2` | [manifest](../../package.json), [lockfile](../../package-lock.json) |
| Node declarations | `@types/node` declared `^26.1.1`, locked `26.1.1` | [manifest](../../package.json), [lockfile](../../package-lock.json) |
| Compiler | Strict, ES2022 target, NodeNext modules/resolution, DOM types | [tsconfig.json](../../tsconfig.json) |
| Build | Clean `dist`, compile source with declarations/maps, rewrite aliases to `.js` | [build config](../../tsconfig.build.json), [scripts](../../package.json) |
| Formatting | EditorConfig and Prettier configuration; no installed formatter or lint command | [contributor rules](../../CONTRIBUTING.md#code-style) |
| Packaging | Allowlist: `dist`, README, CONTRIBUTING, `docs`; raw cache excluded | [package.json](../../package.json) |

There are no runtime dependencies in the manifest. The implementation uses platform fetch, Headers, FormData, Blob, AbortController, URL, and crypto APIs. New platform APIs must work on the declared runtime floor; Node 26 type declarations and local Node 22 execution do not establish Node 20 compatibility by themselves.

## Commands and when to use them

Use `npm ci` for a fresh checkout. Existing node_modules can be reused for documentation work; this setup does not require installing new tools.

| Change | Required verification |
| --- | --- |
| Documentation only | Check content, local links/anchors, stated commands and sources; check ignores/package list if caching changes |
| Source code | `npm run typecheck`, `npm test`, `npm run build` |
| Exports, dependencies, build, release | Above plus `npm run pack:check`, `npm run test:package` |
| Endpoint coverage | `npm run audit:endpoints`; optional `-- --write` saves an ignored report in `.agent-cache/docs/endpoint-audit.md` |

`npm test` covers flat `tests/client`, `tests/core`, and `tests/services` globs. `test:package` builds and runs a separate packed-package installation test. `pack:check` builds before dry-run packing. For documentation-only packaging inspection, `npm pack --dry-run --ignore-scripts --json` lists the package without invoking prepack or rebuilding artifacts.

[CI](../../.github/workflows/ci.yml) runs `npm ci`, typecheck, tests, build, pack check, and package smoke test. [npm publication](../../.github/workflows/publish-npm.yml) and [GitHub Packages publication](../../.github/workflows/publish-package.yml) are separate workflows triggered by a published release or manual dispatch. They are references, not routine development commands; do not publish as part of harness or endpoint work.
