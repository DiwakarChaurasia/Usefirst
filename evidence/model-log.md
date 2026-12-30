# Codex model and effort log

The available local Codex session files, including compressed rollouts, and the thread index contained no matching UseFirst or NewProject record. The task summaries below come from the project conversation, source files and observed outputs. They are grouped by work, not reconstructed session boundaries. Dates, exact model IDs, actual settings and the original effort rationale need owner confirmation from a session export. Git dates refer to repository preparation only.

| Date | Task | Model | Reasoning effort | Why this effort fit | Outcome |
| --- | --- | --- | --- | --- | --- |
| TODO (owner to confirm) | Understand and define the dinner-time decision | TODO (owner to confirm) | TODO (owner to confirm) | TODO (owner to confirm) | Demo kitchen and two-week pilot design |
| TODO (owner to confirm) | Design the mobile layout and plan portions | TODO (owner to confirm) | TODO (owner to confirm) | TODO (owner to confirm) | Stable IDs, paise rounding and undo boundaries |
| TODO (owner to confirm) | Build the app and recipe fallback | TODO (owner to confirm) | TODO (owner to confirm) | TODO (owner to confirm) | 18 rules, 17 direct video entries and search fallback |
| TODO (owner to confirm) | Debug reload and 360px tests | TODO (owner to confirm) | TODO (owner to confirm) | TODO (owner to confirm) | Private iframe storage and repeated browser checks |
| TODO (owner to confirm) | Deliver documentation and release builder | TODO (owner to confirm) | TODO (owner to confirm) | TODO (owner to confirm) | Local standalone HTML and agent instructions |
| TODO (owner to confirm) | Automate CI, Pages and releases | TODO (owner to confirm) | TODO (owner to confirm) | TODO (owner to confirm) | Three workflow definitions parsed locally |

## Logged at the time (from 22 Dec 2026)

| Date | Task | Model | Reasoning effort | Why this effort fit | Outcome |
| --- | --- | --- | --- | --- | --- |
| 24 Dec 2026 | Fix LICENSE holder formatting | 6.3 Astra | Medium | Medium was selected; under the effort policy, Low would have been enough for a text-only change. Switched to Low for later documentation tasks. | LICENSE corrected |
| 26 Dec 2026 | Add live demo URL and hosted results | 6.3 Astra | Medium | Medium was selected; under the effort policy, Low would have been enough for a text-only change. Switched to Low for later documentation tasks. | README and verification updated |
| 26 Dec 2026 | Correct effort rationale in model log | 6.3 Astra | Low | Text-only correction, checked by reading the diff | Rationale aligned with policy |
| 26 Dec 2026 | Record hosted CI, Pages and release verification | 6.3 Astra | Low | Text-only update, checked by reading the diff | Hosted checks and v1.0.0 download and opening recorded |
| 30 Dec 2026 | Add UseFirst score and completed-week streak | 6.3 Astra | Medium | New feature with clear rules and existing tests to catch problems | 104 Node checks and browser suite passed on the feature branch |
| 30 Dec 2026 | Remove discard influence from score | 6.3 Astra | Medium | Scoring logic change with tests to update | Discards no longer affect the score |
| 30 Dec 2026 | Fix PR #1 scoring and batch identity | 6.3 Astra | High | Adds a data field and changes how history is scored; mistakes would affect saved records | 124 Node checks and browser suite passed, including backup and 360px layout checks |

## Effort policy

Proposed for future work. Historical use is unconfirmed.

- **Low** for documentation and small CSS edits. Review the diff and inspect the affected viewport.
- **Medium** for features such as ingredient aliases or recipe links. Check the happy path and missing data.
- **High** for the data model, partial splits, migration and test harness changes. Trace rounding, rollback, old records, reloads and isolation across browser contexts.

## Why these Codex capabilities fit

- Source edits kept the runnable product in one file. Executing that same script in Node avoided duplicating the calculation logic in tests.
- Browser automation reproduced the reported carrot and cheese case. The isolated iframe tests layout at 360px even when a desktop browser clamps its window width.
- Search located a standalone paneer bhurji video. When a suitable carrot-cheese video could not be verified, the implementation used an encoded search link.
- Shell commands checked repeated runs and built the release. Git records real preparation steps and GitHub Actions defines future checks. See [hosted CI and Pages results](verification.md#verified-deployment-owner-reported).
