# Working on UseFirst

UseFirst helps a household decide which groceries to use next and record discarded portions in INR. Read README.md and inspect the affected behavior before editing.

## Product invariants

- Keep the entire app in UseFirst.html. Support file:// in Chrome and Edge. No frameworks, package installs, accounts, remote assets or automatic network calls. Only explicit YouTube links need connectivity.
- Preserve separate ufOwn and ufSample data, stable IDs, old records and backup compatibility. Round splits in paise. Never overwrite either kitchen on invalid import.
- Keep the food safety footer. Dates are adjustable reminders. Exclude overdue items from recipes. Used value measures purchase cost. Do not present it as a financial benefit or claim measured waste reduction without real pilot records.
- Keep mark(i,n,reason), partial(i,fraction) and cook(ids,shares) programmatic. Put confirmations in UI handlers. Preserve one undo snapshot per action.

## Verification

Run commands from the repository root with Node 22+.

- `node checks.cjs` evaluates the embedded script in a VM. The fake DOM supplies plain querySelector objects and empty querySelectorAll lists. FormData only supplies food, qty, cost and day. Guard browser-only APIs including navigator, Blob, URL.createObjectURL, document.createElement and setTimeout. Avoid depending on new fields in the VM.
- `node test.cjs` uses a fresh browser profile. Set CHROME to a Chrome or Chrome Headless Shell executable. On Linux use `CHROME="$(which google-chrome)" node test.cjs`. Keep the isolated 360px iframe and parent reload checks.
- Never delete or weaken a test to make it pass. Add regression tests for changed behavior. Run `node release.cjs` to build the standalone file.

## Definition of done

Both suites pass, the 360px layout is checked and README.md reflects the current behavior and counts. Report failures and unverified cases. Never invent model IDs, reasoning settings, dates, sessions, metrics or outcomes. Use “TODO (owner to confirm)” for missing evidence. Separate proposed policy from actual settings and owner reports from automated results. Never backdate commits or manufacture history. Keep raw sessions and household backups private.
