# TrustShield AI · Think before you trust.

## Run v0.4.0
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
3. Choose one clear payment QR image or a screenshot of English text (PNG/JPEG/WebP up to 8 MB and 16 MP).
   Check the extracted text for recognition errors. No camera or money transfer is involved.
4. Open Scam Academy to practice responding to a refund request.

## Limitations
Rule-based signals are uncalibrated. Two signals or a secret request raise high concern.
False alarms and missed threats are possible. Limited Tamil, Hindi and Tanglish triggers.
English OCR via Tesseract.js. jsQR decodes one QR. Only simple upi://pay links are supported.
ID, claimed name and amount come from the link. Other payment conditions and signatures
are not checked. Matching fields cannot authenticate a recipient. Never rely on a scan alone.

Images remain in the browser. No scan history. Review every draft manually. Patterns can miss
personal data or remove too much. Copying may sync text through your system clipboard.

## Testing
Run `node test.js` without packages. For the generated image tests use `npm install --ignore-scripts`,
`npx playwright install chromium`, then `npm run browser`. See EVIDENCE.md for status.

## v0.3.0 features
Select English, Tamil or Hindi for core safety guidance, quiz and emergency help.
Some controls, errors and payment details remain English. Read aloud requires a matching
local device voice. Ask family previews a fixed message without scan data. You choose
the recipient through system sharing or paste the draft yourself. No contact list is read.
India financial fraud help uses [the national portal](https://cybercrime.gov.in/) and 1930.

A small multinomial naive Bayes classifier learns from 24 fictional examples at startup.
It uses unique word counts with add-one smoothing. Two contributing words and log odds
above 0.85 add one signal. This experimental heuristic has no validated accuracy.
The model cannot remove rule warnings. Never treat a low signal count as approval.

## Publishing
Set Settings → Pages → Source to GitHub Actions. Run Offline scanner checks on main.
After tests pass, build.js copies the scanner and local assets into an empty dist/
directory. Only main deploys the static site. See the Actions job for the published URL.

## v0.4.0 evaluation
Read [the measured results](METRICS.md). Run `node evaluate.js` to reproduce them.
The 120 fictional cases are separate from training by exact text, with 60 examples
per class. Labels describe intended scenarios and can be ambiguous from text alone.
The evaluation was written by the developer after seeing the rules. It is neither
a blind external study nor calibrated to real message prevalence.
Do not use these messages for training. Use a fresh holdout for future claims.

The responsive scanner includes separate text, screenshot and payment QR controls.
Run `node smoke.js "path-to-chromium"` for basic local browser checks without npm.
Use the Playwright suite above for actual 390px and desktop widths plus image recognition.
