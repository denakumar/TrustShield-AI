# TrustShield AI · Think before you trust.

[Open TrustShield AI](https://denakumar.github.io/TrustShield-AI/)

## v1.2.0 · Release candidate

Choose **Start a group demo** below the scanner for three fictional examples and a quiz in the selected language. Use a fresh tab before projecting. After the third answer, print an optional participation certificate. Write the name by hand. Close the demo with Escape. **Copy app link** shares only the public homepage. GitHub feedback is public.

[Privacy](PRIVACY.md) · [Terms](TERMS.md) · [Credits](COPYRIGHT.md) · [Third-party notices](THIRD_PARTY_NOTICES.md) · [Security](SECURITY.md)

## v1.1.4 · Published

Once **Offline ready** appears, you can reload the scanner offline after using **Skip to scanner** or opening a link with a query string. These links use the same cached page.

## v1.1.3 · Published

The initial offline download covers text, payment checks and QR images. For offline screenshot checks, select the screenshot language and choose **Download for offline screenshots** while connected. The first screenshot also starts this download. Wait for **Language ready offline** before disconnecting. English requires about 7 MB of files. Tamil or Hindi adds about 1.4 MB each. Actual transfer depends on caching and compression.

The browser remembers only the Large text setting in local storage. Turning it off removes the preference. Scans are never saved there. Use Tab and Enter on **Skip to scanner** to bypass the header.

## v1.1.2 · Published

The scanner distinguishes common bank safety reminders and coordinated prohibitions from requests for credentials. Symbol-only messages ask for more information. Expected amount errors are shown next to the report in the selected language. Blank amounts remain optional.

## v1.1.1 · Published

Some routine notices, such as school timetables and in-person registration instructions, now receive contextual guidance without triggering a generic warning. Always verify the destination independently. The scanner does not open links or establish their ownership.

## v1.1.0 · Published

Paste a forwarded message or upload a merchant QR image. The scanner skips common chat timestamps and forwarding labels. Enter a sender separately if you want the sender check. New warnings cover paid review tasks, intrusive loan offers and threatening smart meter callbacks.

For BharatQR, the scanner supports a subset of EMV merchant codes starting with `000201`. It checks the account identifier A000000524 in 26.00 and reads a UPI ID in 26.01, INR currency 356 in tag 53 and an optional amount in tag 54. A valid checksum detects accidental changes but cannot establish who owns a code. Unsupported layouts require manual verification.

For physical testing, use the [printable A4 test sheet](merchant-print.svg) with the [phone checks](RELEASE.md). It contains fictional merchant codes. Open them only in TrustShield.

On devices reporting 4 GB of memory or less, the scanner limits the working canvas to 1.2 megapixels for QR and 2 megapixels for OCR. Crop around small text or distant QR codes for better results.

If you already paid, open the recovery checklist for reporting, bank contact and receipt details. In supported browsers, the install button appears when the browser offers installation.

[Release checks and limitations](RELEASE.md) · [Change history](CHANGELOG.md)

Choose **I expect a one-time payment** when comparing UPI details. The report calls out conflicting recurring terms and monthly debits. Review the recipient and limits in your payment app. TrustShield cannot authenticate a sender, approve a payment, block a transfer or certify that an image is accurate.

For a clean release check use Node.js 24 with Chromium installed.

```sh
npm ci --ignore-scripts
npx playwright install chromium
npm run release
npm audit
node build.js
```

The final packaging step requires an empty or absent dist directory. The browser suite builds its own temporary offline copy. To use an existing Chromium executable set CHROMIUM to its path. The GitHub workflow uses TRUSTSHIELD_BROWSER=chrome.
## v0.9.4 · Accessible audio

Read aloud plays numbered safety steps using a voice marked local by the browser. Slower speech changes the reading rate. Stop reading, Clear, editing a message or changing the language stops playback. If Tamil or Hindi speech is unavailable, a separate button offers an approximate Tanglish or Hinglish summary using a local English voice. Full instructions remain visible in the selected language. Names, payment fields and message text are never used to construct speech.

Run `node accessibility-test.js` to check six page states with axe, keyboard controls, forced colors and simulated voice selection. Device voice availability and pronunciation need listening tests.

## v0.9.3 · Tamil and Hindi screenshots

Select **Screenshot language** before picking an image. English, Tamil with English, and Hindi with English are available. English is the default in every interface. Select a regional option while connected and wait for its download before working offline. An upload keeps its original recognition language even if the interface changes during processing. Change the selection and upload again to retry.

Recognition stays on the device. If the best OCR pass scores below 70 or lacks a confidence score, a result with no other warnings asks you to review the text. Strong warnings remain in place. The threshold is a review aid. It does not establish accuracy. Compare names, amounts and links with the original screenshot. Edit mistakes and scan again.

The browser and offline tests render fictional screenshots using local test fonts. Run `npm run browser` with Chromium installed, then `node build.js` with an empty dist directory and `node offline-test.js`. The fonts are test-only and excluded from the published site.

## v0.9.2 · Recovery guidance and accessible reports

Open **Already responded? Get help** in the report, even without a scan. Select the action taken to see guidance for payments, credentials, links, apps or screen sharing, lost SIM service or threats. Read aloud uses the selected guidance while expanded. Changing language retains the selection. Clear removes it. Large text increases control sizes and switches to one column for the current page.

**See warning words** highlights selected phrases in the redacted preview. It is a reading aid, not a full explanation of the score. Automatic redaction can miss details. Message text is not included in family sharing or speech.

Run `node scenario-test.js` for 2,000 synthetic variations of 40 labelled templates (five prefixes, five suffixes and two spacing styles). Before tuning, 875 of 1,000 fraud variants reached high concern and 35 of 1,000 ordinary variants raised warnings. After fixes to spacing, Hindi negation, screen sharing and SMS labels, all variants met their expected outcomes. These same templates informed the changes. The results measure regressions, not field accuracy.

Guidance references include the [Indian reporting portal](https://cybercrime.gov.in/), FTC guidance on [malware](https://consumer.ftc.gov/articles/malware-how-protect-against-detect-and-remove-it) and [SIM swaps](https://consumer.ftc.gov/consumer-alerts/2019/10/sim-swap-scams-how-protect-yourself), and [eSafety guidance on unwanted contact](https://www.esafety.gov.au/key-topics/staying-safe/unwanted-contact).

## v0.9.1 · Angled QR photos and mobile image processing

If normal and thresholded QR reads both fail, the worker estimates four corners from dark pixels and corrects perspective. This fallback works best with one isolated code against a light background. Crop out other text or dark borders if it fails. Review the recipient and amount independently.

The app now limits working canvases to 2.4 megapixels for QR and 4 megapixels for OCR, with a 4,096 pixel maximum edge. Decoding the original photo still uses memory. Small codes in large scenes may need cropping. Clear and new scans stop the active pixel worker, and outdated OCR results are discarded.

Run `node image-test.js` with development dependencies installed for a synthetic trapezoid test with ten tilt ratios and two blank controls. The browser suite also uploads an 8.64 megapixel version of one fixture. These tests use one fictional payment payload and do not measure camera accuracy or phone performance.

## v0.9.0 · Mobile safety reports

Paste text or import a screenshot or QR. Add a sender only if you know the actual sender ID. The optional sender check combines account instructions with a personal-looking number. It cannot authenticate anyone. The scanner also checks traffic-fine app requests, SIM forwarding, trading groups, blackmail, selected lookalike domains and UPI references, links and recurring terms. These checks are heuristics. Always verify the recipient and payment type yourself.

Red, amber and teal reports include symbols and instructions in English, Tamil and Hindi. Reports for high concern link to 1930 and the Indian reporting portal. Review the redacted preview for missed details before copying. Family sharing uses a separate generic message. Voice uses local voices only. If unavailable, the app displays numbered steps.

### Offline build

Install development dependencies with npm install --ignore-scripts and run node build.js with an empty dist folder. Serve dist over HTTPS or localhost. Wait for the offline-ready indicator before disconnecting. Screenshot packs are optional and may need downloading again after an update. Browser storage eviction can remove these files. The source server and directly opened HTML do not install the offline bundle.

On supported devices, install the packaged app and choose TrustShield from the share menu. The service worker handles text and URL shares up to 6,000 characters by POST. It returns an uncached page, without adding the text to the address. Only use sharing while the app is installed with its worker active. A browser without an active worker could submit the POST to the host. Paste manually for sensitive content. Image imports are local file selections. QR scanning tries up to six codes and lets you choose a result. Overlapping codes and severely distorted photos may need cropping.

Run node offline-test.js after building with Chromium installed. The synthetic challenge is regression coverage. Two previously missed examples were used to refine this version. Test results do not estimate real-world accuracy.
## v0.8.0 · Context and payment checks

Run Analyze, then Check for other warning signs for an extra on-device comparison. As of v1.1.3 the eight features and three prototype scores run directly in JavaScript. The earlier ONNX export remains available for reference in make-intent.js.

## v0.7.0 · Message categories and payment checks

Try a fictional message, select Analyze, and review the suspected pattern, risk level
and reasons. Category names describe possible patterns. They cannot verify intent.
Open-amount UPI codes show payment details. Enter ₹100, 1,000 or 1,00,000.50 to
compare against a fixed amount. Always verify the recipient and final amount separately.
Web QR codes are screened as text and never opened. A failed image read preserves the draft.

[Regression results and limitations](VALIDATION.md) · [Browser checks](https://github.com/denakumar/TrustShield-AI/actions)

## Earlier v0.6.0 · On-device screening

[Performance and limitations](EFFICIENCY.md) · [Automated tests](https://github.com/denakumar/TrustShield-AI/actions)

The browser loads precomputed weights. A second model identifies potential English
promotions without escalating them to high concern. A new number paired with a
request for help triggers an impersonation warning. Always verify through a known channel.

## Run v0.9.0
Open index.html directly for message checks, text masking, pasted UPI links and the quiz.
For image features download the source ZIP, extract, open a terminal in the folder with
package.json and use Node.js 24 or newer.

```sh
npm install --omit=dev --ignore-scripts
npm start
```

Visit http://127.0.0.1:4173. Installation needs internet. After setup, all scan assets
come from the local server. Stop with Ctrl+C. No credentials or API keys required.

## Try it with fictional inputs
1. Choose Bank alert, then Analyze. Review the warning and masked text. Edit the original to reset.
2. Choose UPI mismatch. Compare ₹499 against ₹99. Change expected amount to 499 and analyze again.
3. Choose one clear payment QR image or a screenshot of English, Tamil or Hindi text (PNG/JPEG/WebP up to 8 MB and 16 MP).
   Check the extracted text for recognition errors. No camera or money transfer is involved.
4. Open Scam Academy to practice responding to a refund request.

## Limitations
Rule-based signals are uncalibrated. A secret request, two signals, or a strong experimental match outside ordinary contexts can raise high concern.
False alarms and missed threats are possible. Limited Tamil, Hindi and Tanglish triggers.
Tesseract.js reads English, Tamil and Hindi. The QR scanner can show multiple choices. Payment support includes simple upi://pay links and the merchant QR subset described above.
ID, claimed name and amount come from the link. Other payment conditions and signatures
are not checked. Matching fields cannot authenticate a recipient. Never rely on a scan alone.

Images remain in the browser. No scan history. Review every draft manually. Patterns can miss
personal data or remove too much. Copying may sync text through your system clipboard.

## Testing
Run `node test.js`, `node cases.js` and `node bugs.js` without packages. For the generated image tests use `npm install --ignore-scripts`,
`npx playwright install chromium`, then `npm run browser`. See EVIDENCE.md for status.

## v0.3.0 features
Select English, Tamil or Hindi for core safety guidance, quiz and emergency help.
Some controls, errors and payment details remain English. Read aloud requires a matching
local device voice. Ask family previews a fixed message without scan data. You choose
the recipient through system sharing or paste the draft yourself. No contact list is read.
India financial fraud help uses [the national portal](https://cybercrime.gov.in/) and 1930.

The original training script builds 1,024 synthetic examples from 128 clauses and eight
context prefixes per language, balanced equally between classes. Inspect templates in
index.html. A naive Bayes classifier uses distinct words, add-one smoothing, a
stop list and a minimum of two supporting words with log odds over 1.65.
Repeated contexts do not provide the diversity of independent real messages.
Rules also distinguish warnings against sharing secrets from direct requests.
No signal count establishes safety.

## Publishing
GitHub Pages uses GitHub Actions. Push to main or run Offline scanner checks manually.
After tests pass, build.js copies the scanner and local assets into an empty dist/
directory. Only main deploys the static site. See the Actions job for the published URL.

## Historical v0.5.0 evaluation
Run `node evaluate.js` to reproduce [METRICS.md](METRICS.md).
The [80 new cases](fresh.txt) compare both engines after the
[detector freeze](https://github.com/denakumar/TrustShield-AI/commit/93699bcae608917c3223c080daf25ded65fd1673).
High concern caught 32/40 scams versus 9/40 previously, both with 3/40 false alarms.
Counting any warning caught 37/40 but flagged 13/40 ordinary messages.
The 120 original examples are development data. The test checks normalized text
overlap with training, training clauses and prior examples. All labels reflect
fictional scenarios written by the same author. Some messages are ambiguous.
Use a new holdout for future model changes.

The responsive scanner includes separate text, screenshot and payment QR controls.
Run `node smoke.js "path-to-chromium"` for basic local browser checks without npm.
Use the Playwright suite above for actual 390px and desktop widths plus image recognition.

## Historical v0.5 external screening check
[Results for 5,574 public SMS messages](EXTERNAL.md) show that even the broader
threshold missed 468 of 747 spam messages. Always verify identity separately.
The corpus labels spam, not verified scams. It cannot establish real-world fraud accuracy.

Download the [UCI collection](https://archive.ics.uci.edu/dataset/228/sms+spam+collection)
and extract it outside this repository. Run `node external.js /path/to/SMSSpamCollection`
to print only aggregate results. Do not commit or distribute message bodies.
