# Add the UseFirst score to History

**Planned merge date — 11 January 2027.** Keep this branch out of main through 10 January, when the two-week pilot ends. Introducing a score midway could change how often people log uses and discards. That would make the baseline and reminder weeks unfair to compare.

## Review notes

- Compute points and streaks from the current kitchen's history. Undo, restore and backup import recalculate the card.
- Count only on-time Used records completed from 11 Jan 2027 through today. Keep earlier history visible. Discards and late uses never contribute.
- Share the original batchId across split pieces and preserve it through export and import. Older records fall back to their own ID. Round points once per batch. This week's points use the difference in rounded balances across the week boundary.
- Award 25 points per completed Monday–Sunday week with three or more distinct qualifying batches. One qualifying batch keeps the streak going. Three portions of one purchase cannot earn a bonus.
- Remind people editing a batch to use Add item for new purchases.
- No pilot results evaluate the score. Confirm the actual merge date before applying the README release note.

## Checks

- Node VM suite — 124 checks passed, including three ways to split a 1 kg batch, the start date and future dates.
- Chrome Headless Shell — PASS, including the 360px card with 100,520 points and a 52-week streak, undo, restore, deletion and a legacy backup import.
