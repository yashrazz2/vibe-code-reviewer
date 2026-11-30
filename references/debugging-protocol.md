# Root-Cause Debugging Protocol

Follow these steps whenever an error, crash, or regression is reported:

1. **Read the Full Error First:** Never guess-and-check. Inspect the exact error message, stack trace, file path, and line number. If logs or environment details are missing, ask the user before editing.
2. **Find the Root Cause, Not the Symptom:**
   - Never hide a `null` crash by wrapping it in `try { ... } catch {}` or `?.` without knowing *why* it was `null`.
   - Never delete tests, disable TypeScript checks (`@ts-ignore`), or weaken Zod/DB validation to make an error disappear.
3. **Break Fix Loops Early:** If a fix introduces a new error or brings back an old bug after 2 attempts, stop patching—re-read the data flow from source to UI and state the root cause clearly.
4. **Surgical Diffs & Git Checkpoints:** Edit only the lines required for the fix so working features are never accidentally deleted. Encourage small commits before risky refactors.