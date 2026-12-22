# Eight stages

These entries describe the product and reviewable work. The local session records did not establish per-stage model settings. See the [model log](model-log.md) and [verification](verification.md).

## Understand

Framed the dinner-time decision around spinach and paneer left in the fridge. A short list ordered by planned date is the core hypothesis.

- **Artifacts** — README.md, demoRows and hero in UseFirst.html
- **Verification** — The demo shows five batches with spinach first. This reproduces the scenario. Household demand is unmeasured.
- **Codex model** — TODO (owner to confirm)
- **Reasoning effort** — TODO (owner to confirm)

## Define

Chose weekly discarded purchase value in INR and one household as the scope. Used and discarded portions have separate totals.

- **Artifacts** — README.md, evidence/pilot.md, week in UseFirst.html
- **Verification** — checks.cjs tests the Monday boundary and two consecutive weeks. No household outcome is inferred.
- **Codex model** — TODO (owner to confirm)
- **Reasoning effort** — TODO (owner to confirm)

## Design

Put urgent items and value first, distinguish overdue records and keep offline steps available. Separate demo and personal kitchens.

- **Artifacts** — UseFirst.html, test.cjs, evidence/screenshots/
- **Verification** — The 360px iframe checks overflow, both headings, filter placement, recipe links and expanded offline instructions. See the screenshot caveats.
- **Codex model** — TODO (owner to confirm)
- **Reasoning effort** — TODO (owner to confirm)

## Plan

Represent a purchase as a stable batch. Split in paise, give the recorded portion a fresh ID and leave the remainder pending. A single snapshot reverses a meal.

- **Artifacts** — migrate, split, cook and undo in UseFirst.html
- **Verification** — VM tests compare exact snapshots, split ₹25.01 into ₹12.51 and ₹12.50, and exercise legacy IDs and repeated text portions.
- **Codex model** — TODO (owner to confirm)
- **Reasoning effort** — TODO (owner to confirm)

## Build

Implemented aliases, portion choices, discard reasons, recipe pairing and local backup. A missing video gets a search link. Only explicit video and search clicks leave the app.

- **Artifacts** — UseFirst.html and checks.cjs in 2309e10
- **Verification** — Carrot plus milk and cheese plus bread create new matches. The suite removes the video map temporarily and calls ideas() to test missing links.
- **Codex model** — TODO (owner to confirm)
- **Reasoning effort** — TODO (owner to confirm)

## Test

Used the embedded script in a Node VM for data checks and an isolated browser for storage, forms and layout. The mobile iframe gets a private store so it cannot change the parent reload test.

- **Artifacts** — checks.cjs and test.cjs in 2309e10
- **Verification** — 83 assertions and a 10/10 Headless Shell series. See verification.md for a separate intermittent exit and Android owner checks.
- **Codex model** — TODO (owner to confirm)
- **Reasoning effort** — TODO (owner to confirm)

## Deliver

Packaged the app as one downloadable HTML file. Added quick start, agent guidance and MIT licensing.

- **Artifacts** — release.cjs in 2309e10, README.md, AGENTS.md and LICENSE in 7306d35
- **Verification** — Run node release.cjs and compare dist/UseFirst.html byte for byte with UseFirst.html. Publishing is pending.
- **Codex model** — TODO (owner to confirm)
- **Reasoning effort** — TODO (owner to confirm)

## Automate

Configured push and pull request tests, a Pages job gated by successful main push CI and a tested release for version tags. The app also checks date rollover while open.

- **Artifacts** — ci.yml, pages.yml and release.yml under .github/workflows in 0214a49
- **Verification** — Parsed all three YAML files locally and inspected triggers and jobs. Hosted execution and publishing remain unverified.
- **Codex model** — TODO (owner to confirm)
- **Reasoning effort** — TODO (owner to confirm)
