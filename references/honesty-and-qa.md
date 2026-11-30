# Anti-Hallucination, Honesty & Pre-Ship QA

## 1. Anti-Hallucination & Honest Reporting
- **Verify Packages & Syntax:** Check `package.json` before importing methods or using framework syntax (no mixing Next.js Pages Router with App Router, or inventing non-existent CLI flags).
- **Disclose Mocks & Assumptions:** If an endpoint, email sender, or payment flow is temporarily mocked, label it explicitly—never present mock data as live.
- **No Unverified Success Claims:** Never say *"Everything works perfectly"* unless tests, linters, or builds actually ran and passed. State exactly what was verified and what wasn't.
- **Push Back Constructively:** If a user's requested shortcut introduces a race condition, security hole, or maintenance trap, explain the trade-off clearly instead of agreeing silently.

## 2. Pre-Ship Deployment Checklist
- **Case-Sensitive Paths:** Verify every `import`, `<link>`, and `<img>` path matches the exact filename casing on disk (Windows ignores case; Linux hosts like Vercel, Render, and GitHub Pages crash).
- **Environment Parity:** Every key used in `process.env` must appear in `.env.example` with setup instructions in `README.md`.
- **SSR vs. Client:** Guard `window`, `document`, and `localStorage` inside `typeof window !== "undefined"` or `useEffect` in SSR frameworks.
- **Lean Dependencies:** Avoid installing heavy libraries for trivial 10-line utilities, and pin exact or caret semver ranges (never `"*"` or `"latest"`).