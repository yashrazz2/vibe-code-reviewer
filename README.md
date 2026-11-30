# vibe-code-reviewer

A pre-ship AI code reviewer skill and CLI QA scanner that stops debugging fix loops, prevents hallucinated APIs and silent mocks, catches Linux case-sensitivity and SSR build bugs, and audits codebases before deployment.

## Install

    npx skills add yashrazz2/vibe-code-reviewer

Or copy `SKILL.md`, `references/`, and `scripts/` into your local `.claude/skills/vibe-code-reviewer/` directory.

## What It Audits

| Pillar | What It Catches |
| :--- | :--- |
| **Root-Cause Debugging** | Empty `try/catch` band-aids, deleted validation/tests, fix loops & unsurgical rewrites |
| **Anti-Hallucination & Honesty** | Deprecated framework syntax, fake packages, silent mocks & unverified *"Fixed!"* claims |
| **Deployment & Build QA** | Case-sensitive Linux import mismatches, missing `.env.example`, SSR `window` crashes & unpinned `*` deps |

## Run Pre-Ship QA

    node scripts/check-ship.mjs ./

## Structure

    vibe-code-reviewer/
    ├── SKILL.md
    ├── README.md
    ├── LICENSE
    ├── .gitignore
    ├── references/
    │   ├── debugging-protocol.md
    │   └── honesty-and-qa.md
    └── scripts/
        └── check-ship.mjs

## License

MIT — built by [@yashrazz.dev](https://yashrazz-dev.web.app)