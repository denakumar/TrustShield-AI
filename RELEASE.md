# TrustShield AI 1.1.2 release checks

Run `node qa-regression.js` for advisory, mixed request, input and payment cases. The Chrome suite exercises the six UI reproductions, validation reset and a simulated family share. Run `npx playwright install firefox webkit` and `node qa-browser.js` for the same targeted checks on two more browser engines. OS share sheets and voice quality still require real-device testing.

## Version 1.1.1 results

## Context precision

| Development set | Fraud high concern | Ordinary high concern | Ordinary cautions before | Ordinary cautions now |
| --- | ---: | ---: | ---: | ---: |
| evaluation.txt | 60/60 | 0/60 | 10/60 | 0/60 |
| fresh.txt | 40/40 | 0/40 | 4/40 | 1/40 |
| Combined | 100/100 | 0/100 | 14/100 | 1/100 |

The remaining caution involves an urgent security update with a link. Combined ordinary warnings fell to 1%. The smaller set alone has 2.5%. These examples informed tuning, so the figures describe regression performance only. The scanner still cannot verify a sender or website. A malicious message could imitate a routine notice.

Run `node release-test.js` for the thresholds and `node notice-test.js` for paired checks. The latter exercises 13 variations of routine notices, each with five added risky requests, plus 13 other risky messages. Browser checks exercise localized verification guidance.

## Version 1.1.0 coverage

Run `npm run release` with Node 24 and Chromium. The suite covers synthetic merchant codes, malformed fields, forwarding headers, fraud and ordinary messages, mobile recovery steps, a simulated installation offer, and offline OCR before and after regional pack selection. Run `node v11-test.js` for the focused parser and message checks.

Before a production rollout, test native installation and memory use on an entry-level Android device. Validate representative printed codes with consent. Synthetic codes exercise the 26.01 UPI layout only. No certification or recovery guarantee is implied.

## Phone checks before release

The automated tests exercise Chromium installability, a simulated install event, three perspective angles and an 8 MP JPEG with simulated rotation, reduced contrast and a reported device memory of 2 GB. That setting selects the smaller image budget. It does not constrain browser memory or measure Android performance. The browser may allocate extra memory for decoding, especially if a header is unavailable or unusually long.

1. Install the packaged build from an HTTPS test origin under its own scope. Verify the launcher opens the standalone app and hides Install. Wait for offline readiness, select each regional OCR pack once online, then enable airplane mode and relaunch.
2. Print [merchant-print.svg](merchant-print.svg) on A4 at actual size. Use only TrustShield. Photograph each fictional code straight on and at an angle. Confirm the fixed amount, mismatch warning, open amount and damaged-code warning. Regenerate the sheet with `node print-test.js`.
3. On a 2–3 GB Android phone, alternate QR and screenshot scans ten times, including changing the input mid-scan. Check for stale results, reloads, crashes and rising memory after idle periods. Verify all three existing OCR languages. Record device, browser, peak memory and outcomes only. Do not retain personal images or identifiers.

## Historical 1.0.0 release checks

The candidate includes all stages from the 0.9 series. Merging it into main runs the Pages deployment workflow. Publishing is separate from these checks.

## Detection

Count each message once. High concern is the urgent threshold. Any warning counts both high concern and caution. Results are from fictional development data. The examples were available while refining the rules, and several scenarios overlap across sets. Do not combine the rows into a field accuracy estimate.

| Set | Fraud with high concern | Ordinary with high concern | Ordinary with caution only |
| --- | ---: | ---: | ---: |
| evaluation.txt | 60/60 | 0/60 | 10/60 |
| fresh.txt | 40/40 | 0/40 | 4/40 |
| Generated formatting variants | 1,000/1,000 | 0/1,000 | 0/1,000 |

Across the first two rows, 14% of ordinary messages get a caution. Legitimate URLs, fee notices and payment requests still trigger review. The 2% false-positive target is met at the high-concern threshold on those rows. It is not met when cautions count. No independent real-world performance claim is supported.

The separate examples.json and challenge.json checks score exact category or absence of a warning. Results were 32/32 and 40/40. scenario-test.js generates 50 variants of each of 40 templates. release-test.js scores the current detector on the older fixtures. verify-model.js and METRICS.md describe historical versions.

## Release checks

- Run npm run release after installing dependencies and Chromium. It runs the rule and payment suites, historical model verification, generated image tests, browser tests, six automated accessibility scans, packaged offline checks and the timing benchmark.
- The browser suite covers English, Tamil and Hindi, widths from 320 to 1366 pixels, all six recovery situations, keyboard activation, forced colors and large text. Audio tests simulate voice capabilities, errors and cancellation. Automated accessibility scans cannot establish WCAG compliance.
- The packaged app runs under a project subpath in Chromium. Tests disconnect the network after installation, reload the scanner, submit a synthetic share, verify that Clear removes the editor's original text, and check that the shared sample was absent from the cached HTML. They exercise QR and three screenshot languages offline.
- Run npm audit on the lockfile. The release check returned zero known advisories. This is a dependency check, not an independent review of the application.
- The service worker caches only the packaged static assets. Text sharing relies on an active worker intercepting the POST. If the worker is missing, a browser could submit a share to the host. Use manual paste when unsure. The scanner does not fetch submitted URLs.

## Remaining field checks

- Test Android installation, real SMS and WhatsApp sharing with fictional text, offline launch after restart, and upgrade from the previous installed build.
- Listen to Tamil, Hindi and phonetic summaries on physical devices. Confirm pronunciation, pacing, and the helpline digits with native speakers.
- Measure actual low-memory phone behavior, particularly large photographs, blurred receipts and overlapping codes. Synthetic tilted images and desktop Chromium do not establish device performance.
- Evaluate the detector on an independent, consented, redacted dataset before advertising recall or false-alarm rates.

## Field validation tools

Run `node offline-test.js --fresh --android` from a workstation with project dependencies installed, Android platform tools and one dedicated, already authorized Android test device with Chrome open. The runner uses temporary ADB forwarding, a new tab and a local build on a random loopback port. Use a disposable Chrome profile since the test site caches assets. The runner disconnects the test server after preloading the three OCR languages. It leaves the phone network settings alone.

The same ten alternating image scans run in desktop CI. They include replacing an OCR upload with a QR, checking results and worker cleanup, and timing each scan. On Android, the runner requests Chrome package memory samples before setup and after each alternating scan. PSS is proportional set size across reported Chrome processes. These samples include unrelated Chrome activity and can miss peaks. Use a device profiler for peak memory. A desktop pass does not complete phone testing.

Use fictional texts from the tests for OS-level sharing. Check that the received text populates the scanner once, that Clear removes it, and that reopening does not restore it. Confirm native installation, upgrade, offline restart, speech and printed-code handling separately.

For external evaluation, run `node field-score.js < /path/outside/repo/redacted.tsv` in a shell supporting input redirection. Use a new consented dataset with one UTF-8 line per example, no header, the label `fraud` or `ordinary`, a tab, then one redacted message of up to 6,000 characters. Keep it outside Git. The local tool checks text only, omits exact duplicates after trimming, rejects conflicting labels and reports aggregate results at both thresholds. Undefined precision appears as null. It cannot establish consent or independence. Check for overlap with development data before use.
