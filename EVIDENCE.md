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
|Ship|Runnable offline HTML and Git history packaged for local use. Source published on GitHub. Local commit snapshots replayed onto the initial README commit.|
|Automate|GitHub Actions workflow configured for pushes, pull requests and manual runs. See GitHub Actions for hosted results.|

These checks exercise code paths, not real-world detection accuracy. Edge headless output
was inconclusive. Browser rendering, keyboard accessibility and clipboard behavior need manual verification.
Challenge eligibility dates must be checked against the participant's registration window.
