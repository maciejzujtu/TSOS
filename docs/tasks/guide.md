# guide endpoint expansion

Scope: 7 methods added to `GuideService`, including documented beta and deprecated contracts. Owner: lead agent. Checked: 2026-12-01 against live UJ `apiref/method` metadata and the [official reference](https://apps.usos.uj.edu.pl/developers/api/services/guide/).

Public attachment: BaseClient.guide. Existing signatures are preserved. Types, endpoint definitions, mapping methods, and tests are module-local. Root/client integration and final validation are performed by the lead.

## API reference rows

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `guide.getChapter()` | [guide/chapter](https://apps.usos.uj.edu.pl/developers/api/services/guide/#chapter) | GET | Consumer: required; Token: optional; HTTPS | fields: id\|title; json; beta |
| `guide.getChapters()` | [guide/chapters](https://apps.usos.uj.edu.pl/developers/api/services/guide/#chapters) | GET | Consumer: required; Token: optional; HTTPS | fields: id\|title; json; beta |
| `guide.getEntry()` | [guide/entry](https://apps.usos.uj.edu.pl/developers/api/services/guide/#entry) | GET | Consumer: required; Token: optional; HTTPS | fields: id\|title; json; beta |
| `guide.getEntries()` | [guide/entries](https://apps.usos.uj.edu.pl/developers/api/services/guide/#entries) | GET | Consumer: required; Token: optional; HTTPS | fields: id\|title; json; beta |
| `guide.getGuide()` | [guide/guide](https://apps.usos.uj.edu.pl/developers/api/services/guide/#guide) | GET | Consumer: required; Token: optional; HTTPS | fields: id\|title\|pages[id\|title]; json; beta |
| `guide.getPage()` | [guide/page](https://apps.usos.uj.edu.pl/developers/api/services/guide/#page) | GET | Consumer: required; Token: optional; HTTPS | fields: id\|title; json; beta |
| `guide.getPages()` | [guide/pages](https://apps.usos.uj.edu.pl/developers/api/services/guide/#pages) | GET | Consumer: required; Token: optional; HTTPS | fields: id\|title; json; beta |

## Validation

Integrated and verified. Typecheck, the full 127-test suite, build, package dry run, and installed-package smoke test pass. No live mutations or credentials used.

## Final integration

Integrated on 2026-12-01. The full 127-test suite, typecheck, build, package dry run, installed-package smoke test, and project formatting checks pass. The live UJ audit matches all 593 published methods with no missing definitions. Remaining upstream contract ambiguities are documented in the [API reference](../api.md#contract-details-and-upstream-gaps).
