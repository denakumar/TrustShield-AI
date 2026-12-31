# First release • 30 December 2026
Help a family decide what to do with a suspicious message before replying or forwarding.
Single offline page, pure JS rules, explicit review of redacted text, practice questions.
Acceptance criteria include handling mixed-language OTP requests, distinguishing reminders
from requests, clearing sensitive results on edit and avoiding absolute safety claims.

## v1.1.0 progress review · 31 December 2026

[Production deployment](https://github.com/denakumar/TrustShield-AI/actions/runs/52896598451) succeeded. The original acceptance checks are covered by test.js, bugs.js, precision.js and the browser suite.

- [x] Detect review tasks, predatory loan offers and urgent smart meter threats. Remove supported chat headers.
- [x] Read the supported Indian merchant QR layout, compare payment details and reject bad checksums.
- [x] Offer installation when the browser allows it. Load regional OCR packs on demand, serialize image jobs and show recovery steps.
- [ ] Verify actual Android installation, upgrade, offline restart and incoming WhatsApp and SMS shares.
- [ ] Check Tamil, Hindi and phonetic speech with native speakers on phones, including 1930.
- [ ] Measure low-memory Android scans and try real printed, blurred and overlapping codes.
- [x] Reduce ordinary messages receiving any warning below 2% across the two combined development sets. The v1.1.1 candidate reduces this from 14/100 to 1/100 with 100/100 fraud examples still at high concern.
- [ ] Score a new independent consented, redacted dataset. The development sets informed the rules.

Telugu and Kannada are out of scope. See [field checks](RELEASE.md#field-validation-tools) for reproducible steps. Keep the open boxes until actual observations are available.
