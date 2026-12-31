# TrustShield AI release history

## 1.2.0 · Candidate

- Add a group demonstration, printable participation record and public app link in three languages.
- Explain local checks, privacy and usage limits. Add optional public GitHub feedback and educational demo requests.

## 1.1.4 · Published

- Resolve scanner navigations with query strings or fragments to the cached index page (ISSUE-007).
- Test offline reload and analysis in Chromium after keyboard navigation and direct visits.

## 1.1.3 · Published

- Download one device-compatible OCR core and selected screenshot data on demand. Use the existing JavaScript scorer for additional warnings.
- Add project icons, link preview metadata, localized titles and a keyboard shortcut to the scanner.
- Remember Large text until disabled when browser storage is available.

## 1.1.2 · Published

- BUG-01 and BUG-02 recognize bank advisories and compound prohibitions while checking follow-up requests separately.
- BUG-03 and BUG-04 stop punctuation and emoji alone from producing a reassuring verdict.
- BUG-05 and BUG-06 identify expected amount errors separately from malformed payment links. English, Tamil and Hindi guidance is available in the report and read-aloud controls.

## 1.1.1 · Published

- Reduce generic warnings for narrowly defined schedules, event information, workplace notices and routine expense reminders.
- Keep guidance for unverified links, payments, app installation and QR codes in English, Hindi and Tamil.
- Check mixed instructions and enforce stricter ordinary-message thresholds in CI.

## 1.1.0 · Published

- Check merchant QR fields and checksum before comparing the recipient and amount.
- Skip common chat headers and flag paid reviews, predatory loan offers and smart meter threats.
- Show reporting steps in both recovery views and offer installation when available.
- Cache regional OCR packs on demand and serialize recognition to limit memory use.

## 1.0.0 · Candidate

- Compare one-time payment expectations against recurring instructions and show a monthly debit warning.
- Improve checks for disguised bank addresses, sensitive card requests, private voucher requests and QR instructions in English and Hindi.
- Correct a Tamil password negation error. Keep warnings for links in routine notifications without treating every deadline as high concern.
- Clear the original shared text from the editor's default content. Expand masking for bare links and labelled Tamil and Hindi secrets.
- Add a dependency lockfile and run accessibility and packaged offline tests in the browser suite.

## 0.9.4

Add numbered reading steps, local-only speech selection, a slower rate, a stop control and optional phonetic summaries.

## 0.9.3

Bundle Tamil and Hindi screenshot recognition with English and flag uncertain reads for manual review.

## 0.9.2

Add recovery guidance, redacted highlights, large text and 2,000 formatting regression checks.

## 0.9.1

Correct isolated angled QR photos and bound mobile image processing buffers.

## 0.9.0

Introduce mobile risk reports, optional sender checks, five fraud categories, link checks, payment review, multiple QR selection, installable offline scanning and text sharing.
