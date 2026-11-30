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

1. **Root-Cause Debugging Only:** Never slap an empty `try/catch` or `?.` over a symptom, delete validation/tests to silence a failure, or guess-and-check without reading the error -> Instead read the full stack trace, ask for missing logs, trace why the value is `null`, and apply a surgical fix (`references/debugging-protocol.md`).
2. **Zero Hallucinations & Version Checks:** Never invent APIs, CLI flags, npm packages, or outdated Next.js/React/Tailwind syntax -> Instead check `package.json` for exact installed versions first.
3. **Radical Honesty & Pushback:** Never claim *"Fixed!"* or *"Works perfectly!"* without running checks, never disguise a hardcoded mock as a live integration, and never blindly agree with a flawed technical choice -> Instead state exact verification status, flag mocks upfront, and push back with clear reasoning (`references/honesty-and-qa.md`).
4. **Prevent Deployment Blindness:** Never assume Windows local behavior matches Linux production builds -> Instead verify exact **case-sensitive import paths**, guard `window`/`localStorage` in SSR, pin dependencies, document all `.env.example` keys, and include a clear `README.md`.
5. **Run Pre-Ship QA:** Execute `node scripts/check-ship.mjs <target-dir>` to catch case-sensitive import mismatches, unpinned `*`/`latest` dependencies, `.env` parity gaps, and leftover `TODO`/`FIXME` blockers.