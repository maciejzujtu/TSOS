# surveys endpoint expansion

Scope: 10 methods added to `SurveysService`, including documented beta and deprecated contracts. Owner: lead agent. Checked: 2026-12-01 against live UJ `apiref/method` metadata and the [official reference](https://apps.usos.uj.edu.pl/developers/api/services/surveys/).

Public attachment: BaseClient.surveys. Existing signatures are preserved. Types, endpoint definitions, mapping methods, and tests are module-local. Root/client integration and final validation are performed by the lead.

## API reference rows

| Service method | USOS method | HTTP | Auth | Selectors and response |
| --- | --- | --- | --- | --- |
| `surveys.fillOut()` | [surveys/fill_out](https://apps.usos.uj.edu.pl/developers/api/services/surveys/#fill_out) | POST | Consumer: required; Token: required; HTTPS; scopes: surveys_filling | no field selector; json; deprecated |
| `surveys.getSurvey()` | [surveys/survey](https://apps.usos.uj.edu.pl/developers/api/services/surveys/#survey) | GET | Consumer: required; Token: required; HTTPS | fields: id\|survey_type\|name; json; deprecated |
| `surveys.getSurveys()` | [surveys/surveys](https://apps.usos.uj.edu.pl/developers/api/services/surveys/#surveys) | GET | Consumer: required; Token: required; HTTPS | fields: id\|survey_type\|name; json; deprecated |
| `surveys.getSurveysAboutMe()` | [surveys/surveys_about_me](https://apps.usos.uj.edu.pl/developers/api/services/surveys/#surveys_about_me) | GET | Consumer: required; Token: required; HTTPS; scopes: surveys_reports | fields: id\|survey_type\|name; json; deprecated |
| `surveys.getSurveysToFill()` | [surveys/surveys_to_fill](https://apps.usos.uj.edu.pl/developers/api/services/surveys/#surveys_to_fill) | GET | Consumer: required; Token: required; HTTPS; scopes: surveys_filling | fields: id\|survey_type\|name; json; deprecated |
| `surveys.fillOut2()` | [surveys/fill_out2](https://apps.usos.uj.edu.pl/developers/api/services/surveys/#fill_out2) | POST | Consumer: required; Token: required; HTTPS; scopes: surveys_filling | no field selector; json; beta |
| `surveys.getSurvey2()` | [surveys/survey2](https://apps.usos.uj.edu.pl/developers/api/services/surveys/#survey2) | GET | Consumer: required; Token: required; HTTPS | fields: id\|survey_type\|name; json; beta |
| `surveys.getSurveys2()` | [surveys/surveys2](https://apps.usos.uj.edu.pl/developers/api/services/surveys/#surveys2) | GET | Consumer: required; Token: required; HTTPS | fields: id\|survey_type\|name; json; beta |
| `surveys.getSurveysAboutMe2()` | [surveys/surveys_about_me2](https://apps.usos.uj.edu.pl/developers/api/services/surveys/#surveys_about_me2) | GET | Consumer: required; Token: required; HTTPS; scopes: surveys_reports | fields: id\|survey_type\|name; json; beta |
| `surveys.getSurveysToFill2()` | [surveys/surveys_to_fill2](https://apps.usos.uj.edu.pl/developers/api/services/surveys/#surveys_to_fill2) | GET | Consumer: required; Token: required; HTTPS; scopes: surveys_filling | fields: id\|survey_type\|name; json; beta |

## Validation

Integrated and verified. Typecheck, the full 127-test suite, build, package dry run, and installed-package smoke test pass. No live mutations or credentials used.

## Final integration

Integrated on 2026-12-01. The full 127-test suite, typecheck, build, package dry run, installed-package smoke test, and project formatting checks pass. The live UJ audit matches all 593 published methods with no missing definitions. Remaining upstream contract ambiguities are documented in the [API reference](../api.md#contract-details-and-upstream-gaps).
