# UseFirst

Which groceries need attention before dinner? UseFirst ranks batches by your planned use date, suggests meals from ingredients on hand and records what you use or discard in rupees.

**Live demo** · https://diwakarchaurasia.github.io/Usefirst/

[Runnable app](UseFirst.html) · [Codex Evidence Pack](evidence/README.md) · [MIT license](LICENSE)

## Quick start

1. Download the raw UseFirst.html file and open it locally in Chrome or Edge. No install or account is needed.
2. In the demo kitchen, open Chef recipes, select Palak paneer, choose portions and confirm. Check History or use Undo within six seconds.
3. Switch to My kitchen for personal entries. Add a name, quantity, batch price and target date. Dates are reminders. Follow packaging and food safety guidance.

Records stay in this browser profile. Moving the file, clearing browser data or switching to Pages can change access to records. Export a JSON backup first. Import replaces both kitchens after validation and confirmation. Keep backups private. YouTube videos and searches need internet. Everything else works offline.

## Eight lifecycle stages

### 1. Understand

Forgotten groceries can be overlooked at dinner time. The project tests whether a short, date-ordered list helps one household choose what to cook.

[Understand evidence](evidence/stages.md#understand)

### 2. Define

Compare discarded purchase value across a baseline week and a reminder week with similar grocery spending. No reduction has been measured. Use the [pilot template](evidence/pilot.md).

[Define evidence](evidence/stages.md#define)

### 3. Design

Show overdue entries for attention but exclude them from recipes. Keep demo and personal groceries separate. Chips show up to five urgent batches.

History opens with the UseFirst score, this week's points and the current streak. Points count from 11 Jan 2027. Earlier records stay visible in History. Points have no redemption value. Discards never affect your score, so log them honestly.

**Pilot status** — The score is planned for 11 Jan 2027, after the pilot ends on 10 Jan. It has not been evaluated. If the merge happens on schedule, use this release note: “added after the pilot (merged 11 Jan 2027), not yet evaluated”.

[Design evidence](evidence/stages.md#design)

### 4. Plan

Each batch has a stable id, name, qty, cost, day, addedOn and portion. History adds status, done, time and reason. Split numeric quantities proportionally and display text portions as percentages. Round to paise and retain the balance. Restore returns a separate batch.

[Plan evidence](evidence/stages.md#plan)

### 5. Build

English and Hindi aliases power suggestions and duplicate warnings. Eighteen recipe rules match available batches. Cooked this confirms each portion and supports one undo for the meal. Above 1 kg, 1 L or six units it suggests half. The keyboard and touch controls run in one HTML file.

The card recalculates from History and stores no score. A Used record qualifies only if its done date falls between 11 Jan 2027 and today, inclusive, and is on or before its planned day. Late uses, discards and future dates contribute nothing.

Split pieces keep the original batchId and their share of the original quantity. Existing records without a batchId use their own ID. Version 1 backups remain compatible. We cannot reconstruct unrecorded shares in older purchases. Use Add item for a new purchase instead of editing a remaining portion.

For each batch, add the qualifying shares, multiply by 10 and round once to the nearest whole point. Two halves, a quarter plus the remainder, and a half plus two quarters each earn 10 points. This week's base points are the change from the previous Sunday’s rounded balance. A quarter used last week earns 3 points and the remaining three quarters this week earn 7.

Each completed local Monday–Sunday week with at least three distinct qualifying batches earns 25 bonus points. The streak counts consecutive completed weeks with at least one qualifying batch. Neither the streak nor the bonus includes the open week.

[Build evidence](evidence/stages.md#build)

### 6. Test

The VM checks 124 assertions. The browser suite exercises the 360px score card with six-digit totals and a 52-week streak, legacy backup import, storage isolation and reload. The owner reports checking the layout and backup round trip in Chrome on Android.

[Test evidence](evidence/stages.md#test)

### 7. Deliver

Open the single file locally or try the live demo above. Used value represents groceries consumed, not proven savings or avoided emissions.

[Deliver evidence](evidence/stages.md#deliver)

### 8. Automate

The open app checks for date rollover every 30 seconds. It sends no background reminders when closed. GitHub workflows test changes, deploy passing main pushes and package version tags.

[Automate evidence](evidence/stages.md#automate)

## Test and release

From the repository root with Node 22+ and Chrome installed, run

```sh
node checks.cjs
node test.cjs
node release.cjs
```

Set CHROME to the browser executable if needed. In PowerShell use `$env:CHROME='C:\Program Files\Google\Chrome\Application\chrome.exe'`. On Linux use `export CHROME="$(which google-chrome)"`. The release script reruns the Node checks and copies the app to `dist/UseFirst.html`. Run the browser suite separately.

For GitHub Pages, select GitHub Actions as the Pages source before pushing main. Pushing a version tag such as `v1.0.0` triggers tests and attaches the HTML to a GitHub Release. See [verification limits](evidence/verification.md#not-verified).
