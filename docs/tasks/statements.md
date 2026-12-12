# StatementsService implementation handoff

Implemented 7 endpoint wrappers from the [UJ statements reference](https://apps.usos.uj.edu.pl/developers/api/services/statements/), checked 2026-12-01. Public contracts were reviewed using full `apiref/method` metadata for every path. No live mutations or credentials were used.

## Scope and integration

- Class: `StatementsService`, imported from `@/services/statements/index`. Other module exports: `statementsEndpoints`, `StatementsEndpoints`, and public types.
- Proposed client property: `AdminClient.statements`. Initialize with the client requester.
- All assigned paths are implemented; no deprecated paths occur in this workstream.
- Owned files: `src/services/statements/**`, `tests/services/statements*.test.ts`, and this note. Shared client/root integration remains the lead agent's responsibility.

## Contract details

Statement lookup accepts either `statementId` or the complete `statementCode` and `version` pair, exclusively; invalid combinations reject before dispatch. Batch lookups preserve maps whose missing IDs are `null`; user/declaration methods preserve lists. All endpoints require administrative Consumer credentials and ignore user Tokens.

## Public method reference

| TSOS method                                         | USOS endpoint                                                                                                                 | HTTP | Auth                                           | Important contract                                            |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ---- | ---------------------------------------------- | ------------------------------------------------------------- |
| `AdminClient.statements.getAwaitingStatements()`    | [`statements/awaiting_statements`](https://apps.usos.uj.edu.pl/developers/api/services/statements/#awaiting_statements)       | GET  | Consumer required, Token ignored, Admin, HTTPS | user_id (required); fields; response: json                    |
| `AdminClient.statements.getStatement()`             | [`statements/statement`](https://apps.usos.uj.edu.pl/developers/api/services/statements/#statement)                           | GET  | Consumer required, Token ignored, Admin, HTTPS | statement_id; statement_code; version; fields; response: json |
| `AdminClient.statements.getStatementDeclaration()`  | [`statements/statement_declaration`](https://apps.usos.uj.edu.pl/developers/api/services/statements/#statement_declaration)   | GET  | Consumer required, Token ignored, Admin, HTTPS | declaration_id (required); fields; response: json             |
| `AdminClient.statements.getStatementDeclarations()` | [`statements/statement_declarations`](https://apps.usos.uj.edu.pl/developers/api/services/statements/#statement_declarations) | GET  | Consumer required, Token ignored, Admin, HTTPS | declaration_ids (required); fields; response: json            |
| `AdminClient.statements.getStatements()`            | [`statements/statements`](https://apps.usos.uj.edu.pl/developers/api/services/statements/#statements)                         | GET  | Consumer required, Token ignored, Admin, HTTPS | statement_ids (required); fields; response: json              |
| `AdminClient.statements.getUserStatements()`        | [`statements/user_statements`](https://apps.usos.uj.edu.pl/developers/api/services/statements/#user_statements)               | GET  | Consumer required, Token ignored, Admin, HTTPS | user_id (required); fields; response: json                    |
| `AdminClient.statements.getUserStatus()`            | [`statements/user_status`](https://apps.usos.uj.edu.pl/developers/api/services/statements/#user_status)                       | GET  | Consumer required, Token ignored, Admin, HTTPS | user_id (required); response: json                            |

## Verification

- Focused module tests and behavioral transport/auth tests pass.
- Global typecheck passed after implementation; unrelated concurrent changes are checked separately by the lead.
- Status: ready for shared client/root integration. Full build/package/audit checks remain with the lead.

## Final integration

Integrated on 2026-12-01. The full 127-test suite, typecheck, build, package dry run, installed-package smoke test, and project formatting checks pass. The live UJ audit matches all 593 published methods with no missing definitions. Remaining upstream contract ambiguities are documented in the [API reference](../api.md#contract-details-and-upstream-gaps).
