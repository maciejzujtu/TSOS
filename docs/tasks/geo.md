# geo endpoint expansion

Scope: 8 methods added to `GeoService`, including documented beta and deprecated contracts. Owner: lead agent. Checked: 2026-12-01 against live UJ `apiref/method` metadata and the [official reference](https://apps.usos.uj.edu.pl/developers/api/services/geo/).

Public attachment: BaseClient.geo. Existing signatures are preserved. Types, endpoint definitions, mapping methods, and tests are module-local. Root/client integration and final validation are performed by the lead.

## API reference rows

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `geo.getBuilding()` | [geo/building](https://apps.usos.uj.edu.pl/developers/api/services/geo/#building) | GET | Consumer: ignored; Token: ignored | fields: id\|name\|location; json; deprecated |
| `geo.getBuilding2()` | [geo/building2](https://apps.usos.uj.edu.pl/developers/api/services/geo/#building2) | GET | Consumer: ignored; Token: ignored | fields: id\|name\|location; json |
| `geo.getBuildingIndex()` | [geo/building_index](https://apps.usos.uj.edu.pl/developers/api/services/geo/#building_index) | GET | Consumer: ignored; Token: ignored | fields: id\|name\|location; json |
| `geo.getBuildings()` | [geo/buildings](https://apps.usos.uj.edu.pl/developers/api/services/geo/#buildings) | GET | Consumer: ignored; Token: ignored | fields: id\|name\|location; json; deprecated |
| `geo.getBuildings2()` | [geo/buildings2](https://apps.usos.uj.edu.pl/developers/api/services/geo/#buildings2) | GET | Consumer: ignored; Token: ignored | fields: id\|name\|location; json |
| `geo.getRoom()` | [geo/room](https://apps.usos.uj.edu.pl/developers/api/services/geo/#room) | GET | Consumer: optional; Token: optional | fields: id\|number\|building_id\|building_name; json |
| `geo.getRooms()` | [geo/rooms](https://apps.usos.uj.edu.pl/developers/api/services/geo/#rooms) | GET | Consumer: optional; Token: optional | fields: id\|number\|building_id\|building_name; json |
| `geo.getStaticMap()` | [geo/staticmap](https://apps.usos.uj.edu.pl/developers/api/services/geo/#staticmap) | GET | Admin; Token: ignored | no field selector; arrayBuffer; beta |

## Validation

Integrated and verified. Typecheck, the full 127-test suite, build, package dry run, and installed-package smoke test pass. No live mutations or credentials used.

## Final integration

Integrated on 2026-12-01. The full 127-test suite, typecheck, build, package dry run, installed-package smoke test, and project formatting checks pass. The live UJ audit matches all 593 published methods with no missing definitions. Remaining upstream contract ambiguities are documented in the [API reference](../api.md#contract-details-and-upstream-gaps).
