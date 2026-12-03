---
name: vibe-code-reviewer
description: Audit websites and full-stack codebases before shipping—enforcing root-cause debugging (zero fix loops or suppressed errors), anti-hallucination verification against package.json, honest disclosure of mocks/assumptions, deployment checks (Linux case-sensitive paths, SSR safety, .env parity), and pre-ship QA. Use whenever reviewing code, debugging errors, or running a pre-deploy audit.
---
# vibe-code-reviewer

A pre-ship QA and root-cause debugging skill that stops AI coding agents from hallucinating APIs, looping on symptom patches, hiding mocks, or shipping code that breaks in production.

## When to Use

- Auditing any website or repository for bugs, broken links, or deployment risks before pushing.
- Debugging a runtime error, build failure, or unexpected behavior without falling into fix loops.
- Reviewing AI-generated code for deprecated syntax, unpinned dependencies, or missing setup docs.

## Core Rules ("Never X -> Instead Y")

1. **Root-Cause Debugging Only:** Never slap an empty `try/catch` or `?.` over a symptom, delete validation/tests, install random packages, or change five things at once -> Instead read the full stack trace, ask for missing logs, trace why the value is `null`, make one surgical fix at a time, and re-run the reproduction (`references/debugging-protocol.md`).
2. **Zero Hallucinations & Complete Output:** Never invent APIs, CLI flags, npm packages, outdated syntax, or truncate code with `// ...rest of code` -> Instead check `package.json` for exact installed versions and implement every file completely.
3. **Radical Honesty & Pushback:** Never claim *"Fixed!"* or *"Works perfectly!"* without running checks, never disguise a hardcoded mock as live, and never enter *"You're absolutely right!"* sycophancy loops -> Instead summarize exact changes, flag mocks upfront, and push back with clear reasoning (`references/honesty-and-qa.md`).
4. **Prevent Deployment Blindness & Failure-Path QA:** Never assume Windows local behavior matches Linux builds or treat *"no console error"* as proof -> Instead verify **case-sensitive import paths**, test offline/500/empty/`320px` states, guard `window`/`localStorage` in SSR, pin dependencies, document `.env.example`, and include a `README.md`.
5. **Run Pre-Ship QA:** Execute `node scripts/check-ship.js <target-dir>` to catch case-sensitive import mismatches, unpinned `*`/`latest` dependencies, `.env` parity gaps, truncated stubs, and leftover `TODO`/`FIXME` blockers.