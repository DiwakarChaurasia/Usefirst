# Verification record

## Automated checks

Run from the repository root with Node 22+ and Chrome. The local preparation environment used Node v26.15.0 and Chrome Headless Shell on Windows.

| Command | Observed result | Coverage |
| --- | --- | --- |
| `node checks.cjs` | `83 checks passed` | Embedded VM, calendar boundaries, rounding, identity, undo, matching, backup validation and empty states |
| `node test.cjs` | `PASS` | Browser forms, 360px iframe, parent storage isolation, reload, partial use and backup import |
| Ten consecutive browser invocations | 10/10 printed PASS and returned exit code 0 | One complete repeat series using Headless Shell |

A separate preparation attempt stopped after a PASS line with a nonzero exit. Its cause is unresolved. The runner treats a nonzero browser exit as a failure even if the page reports PASS. The complete series above does not establish that the intermittent issue is fixed.

## Earlier 360px captures

These existing images predate the latest empty and overdue hero changes. The empty kitchen now only offers Add groceries. An entirely overdue group now says “need attention”. See the latest checks for those changes.

- [main-360.png](screenshots/main-360.png)
- [recipes-360.png](screenshots/recipes-360.png)
- [portions-360.png](screenshots/portions-360.png)
- [offline-360.png](screenshots/offline-360.png)
- [add-360.png](screenshots/add-360.png)
- [edit-360.png](screenshots/edit-360.png)
- [some-360.png](screenshots/some-360.png)
- [discard-360.png](screenshots/discard-360.png)
- [empty-360.png](screenshots/empty-360.png)
- [overdue-360.png](screenshots/overdue-360.png)

Earlier scripted checks exercised six recipe confirmations with undo, intercepted eleven external link destinations and rejected malformed JSON and structurally invalid backups without changing either kitchen. Link checks did not play videos.

## Owner-reported checks

The owner reported completing the layout check for chips and action buttons and the export/import round trip in Chrome on Android. Device, browser version and date — TODO (owner to confirm).

## Not verified

- Regular desktop Chrome reliability. A local attempt timed out. The repeat series used Headless Shell.
- Ubuntu Node 22 execution, hosted Actions, Pages URL and GitHub Release download.
- YouTube playback and continued third-party availability.
- Household waste reduction, individual model choices and reasoning settings.
