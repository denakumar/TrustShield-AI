# Codex evidence · 30 December 2026 · v0.1.0
Individual project initiated in a new local Git repository. Assistant used was Codex
based on GPT-6. Exact deployment variant unavailable. No subagents or model APIs.
User selected the name and combined concept, then requested implementation.

|Stage|Work and reproducible evidence|
|---|---|
|Understand|Identified the decision before forwarding a suspicious family message in PLAN.md. No user interviews claimed.|
|Plan|Scoped local detection and acceptance criteria in 131af44.|
|Build|Codex authored the standalone interface and JS engine in f6193d7 using PowerShell.|
|Test|Node 26.15.0 executed test.js with built-in assertions and simulated DOM. See test-results.txt.|
|Review|Codex reviewed data handling, added masking for colon or equals labelled secrets and a regression check. No independent review.|
|Document|README describes setup, scoring, privacy and blind spots. AGENTS.md guides contributions.|
|Ship|Runnable offline HTML and Git history packaged for local use. Source published to GitHub via replay of local snapshots.|
|Automate|GitHub Actions workflow configured for pushes, pull requests and manual runs. Hosted execution pending.|

These checks exercise code paths, not real-world detection accuracy. Edge headless output
was inconclusive. Browser rendering, keyboard accessibility and clipboard behavior need manual verification.
Challenge eligibility dates must be checked against the participant's registration window.

## v0.2.0 · 30 December 2026
Codex (GPT-6 based) implemented image input and UPI comparison in the existing single page.
Chose same-origin assets to avoid sending screenshots to an OCR provider. Added server.js
with an allowlist and loopback binding. Reviewed duplicate fields, stale asynchronous results,
regional digits and masking limits. See test.js and test-results.txt for local checks.
Local server GET / returned 200 and /test.js and /package.json returned 404.
npm registry DNS unavailable in this workspace. browser-test.js generates fictional images
for Chromium to exercise OCR, QR and mobile layout. See Actions for hosted status.
No detection accuracy or production readiness claim.

## v0.3.0 · 30 December 2026
Codex (GPT-6 based) added a 24-example experimental classifier, three-language guidance,
local speech and a three-round quiz. Family sharing passes only a fixed callback request.
Regression checks cover familiar phrases alongside an OTP request, token repetition,
language changes, draft privacy, missing voices and quiz state. Synthetic examples overlap
training data and only check behavior. Browser speech, system sharing, image processing
and Pages publishing require separate verification. The workflow builds a static asset
allowlist and deploys from main after tests.

## v0.4.0 · 30 December 2026
Codex (GPT-6 based) redesigned the scanner and authored 120 labelled examples in
English, Tamil, Hindi and Tanglish. evaluate.js verifies exact training separation,
computes three confusion matrices per group and lists errors in METRICS.md.
High concern missed 27 of 60 scams. Treating any signal as positive produced 24 false
alarms among 60 ordinary cases. Negated requests and indirect requests warrant further
work. Kept detection unchanged for this benchmark. Added reproducibility checks to CI.
Node tests passed. The preview connection timed out. Local headless Chrome exited
before reporting results and Edge returned no DOM. Browser flows remain unverified.

## v0.5.0 · 30 December 2026
Codex (GPT-6 based) expanded training to 128 clauses across four language groups,
each paired with eight context variants. During development the model overflagged
"pay now". Removing filler evidence restored the regression test. Context rules
reduce false alarms for ordinary receipts and negative instructions.
The detector was committed at 93699bcae608917c3223c080daf25ded65fd1673 before authoring
fresh.txt. Run node evaluate.js to reproduce the side-by-side results.
High concern recall increased from 22.5% to 80% on those 80 examples. Its false
positive rate stayed at 7.5%. Standalone model false alarms increased from 0 to 3.
Indirect impersonation still needs work. The corpus is synthetic and developer-authored.
Node regression and benchmark checks ran locally. Registry DNS failed. Direct browser
file access was blocked. Pages returned 404. Check Actions for later hosted results.

## Deployment verified · 30 December 2026

[Open TrustShield AI](https://denakumar.github.io/TrustShield-AI/) · [GitHub Actions run 7](https://github.com/denakumar/TrustShield-AI/actions/runs/52680284188)

The earlier Pages 404 and unverified browser status were resolved. Playwright 1.56.1
could not install Chromium on Ubuntu 26.04. Pinning the test job to Ubuntu 24.04
allowed the Node regression tests, benchmark comparison, Chromium tests, static
build and Pages upload to finish. The publish job succeeded. Browser automation
tested generated QR and English OCR fixtures in CI. On the public site, Codex
verified the Bank alert produced High concern, masked the OTP and link, flagged
the ₹499 mismatch and cleared the report. No real customer messages were used.

## Independent corpus and live layout checks · 30 December 2026

Evaluated the frozen v0.5.0 engine without retraining using the English SMS Spam
Collection (Almeida and Hidalgo, UCI, CC BY 4.0). Used the unchanged
[public mirror](https://github.com/veermshah/cs6350-sms-spam-dataset), Git blob
02462fc99afb936b869333c27668d872b252c811. See EXTERNAL.md for counts, including a
duplicate sensitivity check. These labels measure spam, not confirmed fraud.
No raw SMS examples are included. Real-world multilingual scam validation is still open.

On the published site, a 360 × 800 viewport showed the bank alert warning in
English, Tamil and Hindi without horizontal overflow. Verified reset at desktop width.
Based on the missed synthetic impersonation cases, added a persistent reminder to
call a known number. This UI change leaves the evaluated classifier unchanged.

## v0.6.0 · 30 December 2026

Codex (GPT-6 based) moved model training out of browser startup, added an English
promotional signal and a multilingual rule for changed numbers combined with requests
for money or help. The app contains aggregate weights, no UCI messages. Compared
21 alternating timed trials in Node. The previous detector is preserved in
baseline-v05.js. Added verification of primary weights and normalized Windows line
endings after the first comparison exposed a formatting mismatch.
See EFFICIENCY.md for methodology, limitations and the additional false alarms.
Browser coverage now distinguishes a promotional warning from an impersonation alert.

## v0.7.0 · 30 December 2026

Codex (GPT-6 based) added intent categories to the existing rules and trained weights.
The first 32 fictional examples are developer-provided acceptance cases. A separate
40-message exercise followed an initial classifier freeze. Additional bug fixes followed,
so both sets are now regression tests. See VALIDATION.md. Ran 23 focused assertions
against the archived v0.6.0 page before the fixes and verified the corrected page locally.
Added Chromium scenarios for report visibility, language changes during OCR,
quiz integrity, image failure, payment QR handling and detected message categories.
Earlier results remain reproducible against baseline-v06.js.

## v0.8.0

Codex added context guards, payment checks, a small ONNX intent scorer and image preprocessing. See CONTEXT.md for limitations and precision.js for regression checks.
