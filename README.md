# TrustShield AI · Think before you trust.

## Run v0.2.0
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
