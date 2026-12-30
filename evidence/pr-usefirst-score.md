# Add the UseFirst score to History

**Planned merge date — 11 January 2027.** Keep this branch out of main through 10 January, when the two-week pilot ends. Introducing a score midway could change how often people log uses and discards. That would make the baseline and reminder weeks unfair to compare.

## Review notes

- Compute points and streaks from the current kitchen's history. Undo, restore and backup import recalculate the card.
- Preserve original batch shares through numeric and text splits. Legacy records without reliable shares count as whole batches.
- Award the 25-point bonus only after Sunday closes. An open week cannot extend a streak. A discard never subtracts points.
- No pilot results evaluate the score. Confirm the actual merge date before applying the README release note.

## Checks

- Node VM suite — 104 checks passed.
- Chrome Headless Shell — PASS, including the 360px card, undo, restore, deletion and a legacy backup import.
