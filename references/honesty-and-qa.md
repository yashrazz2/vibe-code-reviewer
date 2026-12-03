# Anti-Hallucination, Honesty & Pre-Ship QA

## 1. Anti-Hallucination, Complete Output & Honest Reporting
- **Verify Packages & Syntax:** Check `package.json` before importing methods or using framework syntax (no mixing Next.js Pages Router with App Router, or inventing non-existent CLI flags).
- **Zero Lazy or Truncated Output:** Never truncate code with `// ...rest of code` or `// existing code here`, never leave stub functions returning hardcoded values, and never tell the user *"you can add validation here"* instead of implementing it.
- **Disclose Mocks & Assumptions:** If an endpoint, email sender, or payment flow is temporarily mocked, label it explicitly—never present mock data as live.
- **No Unverified Success Claims:** Never say *"Everything works perfectly"* unless tests, linters, or builds actually ran and passed. Summarize what changed and state exactly what was verified vs. untested.
- **Push Back Constructively:** If a user's requested shortcut introduces a race condition, security hole, or maintenance trap, explain the trade-off clearly instead of agreeing silently or entering *"You're absolutely right!"* apology loops.

## 2. Pre-Ship Deployment Checklist
- **Failure-Path & Viewport QA:** Never treat *"no console error"* as proof—test offline, 500 errors, empty states, expired sessions, and both mobile (`320px`) and desktop viewports, then review the git diff against the original request.
- **Case-Sensitive Paths:** Verify every `import`, `<link>`, and `<img>` path matches the exact filename casing on disk (Windows ignores case; Linux hosts like Vercel, Render, and GitHub Pages crash).
- **Environment Parity:** Every key used in `process.env` must appear in `.env.example` with setup instructions in `README.md`.
- **SSR vs. Client:** Guard `window`, `document`, and `localStorage` inside `typeof window !== "undefined"` or `useEffect` in SSR frameworks.
- **Lean Dependencies:** Avoid installing heavy libraries for trivial 10-line utilities, and pin exact or caret semver ranges (never `"*"` or `"latest"`).