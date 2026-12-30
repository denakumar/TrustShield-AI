# TrustShield AI v0.7.0 · Validation

The detector combines weighted word evidence with contextual pattern rules. An alert
counts as a positive at either warning level. A category match requires the expected
pattern for suspicious messages, or no warning for ordinary ones. An unflagged message
is never labelled safe. All examples are fictional.

| Dataset | Engine | Alerts on suspicious | Alerts on ordinary | Exact category or no warning |
|---|---|---:|---:|---:|
| Supplied examples | v0.6 | 11/22 | 2/10 | No categories |
| Supplied examples | v0.7 | 22/22 | 0/10 | 32/32 |
| Separate challenge | v0.6 | 11/20 | 4/20 | No categories |
| Separate challenge | v0.7 | 19/20 | 4/20 | 34/40 |

The separate set has 87.5% binary accuracy, 95% recall, 82.6% precision and a 20%
false-positive rate. A zero-cost data offer escaped detection. A card renewal message
triggered a generic warning. Software, coffee, electricity and workshop messages
produced false alarms. The developer wrote this set after the initial detector freeze.
These are regression checks, not estimates of real-world fraud accuracy.

## Reproduce
- Run `node cases.js` for both sets and exact mismatches.
- Run `node bugs.js` for the 23 checks covering reported detection, masking, QR,
  scan state, quiz and language failures. Use `node bugs.js path/to/old/index.html`
  to repeat against the old page.
- Run `node test.js` for existing checks. See README for the Chromium suite.

## Fixes and boundaries
1. APK installations, paid social tasks and mistaken-transfer claims use combined cues.
2. Disguised requests are normalized for analysis separately from the displayed draft.
3. Digital arrest plus authority or call cues raises high concern.
4. Narrow routine contexts avoid escalating tracking requests and interview notices.
5. Masking covers labelled details, self-introductions and common short links. It can
   miss details or mask an entire line. Always review before copying.
6. Web QR content flows through the message scanner without navigation.
7–9. Missing and empty payment amounts are informational. Fixed amounts support
comparisons with validated Indian and international grouping in the expected field.
10–11. Failed scans preserve text. Changing language preserves pending image work.
12. Quiz choices survive language changes and count once.
13. Core field labels, mismatch notices and language-specific guidance are localized.
Some technical text, sample messages and browser controls may remain in English.
14. On narrow screens the page scrolls to the report after analysis.
