# GitHub Copilot repository instructions

Before changing code, read the root `AGENTS.md` and follow it as the repository's engineering contract.

For every task:
- Inspect relevant files, project configuration, dependencies, existing patterns, and tests before proposing an implementation.
- Present a plan before coding: exact files, intended changes, data structures/contracts, edge cases, risks, and validation commands. Obtain approval for material architectural changes or unresolved requirements.
- Never guess package APIs or dependency versions. Verify them from manifests, lockfiles, installed code, and existing usage.
- Make minimal, task-scoped diffs. Do not perform unrelated refactors or add dependencies without justification and approval.
- Do not introduce TODO stubs, empty implementations, fabricated API calls, silent assumptions, or mock data into production paths.
- For TypeScript, preserve strict type safety and never use `any`. Do not convert existing JavaScript to TypeScript unless requested.
- Handle errors explicitly; never swallow exceptions or use empty catch blocks. Validate untrusted inputs and failure states.
- Add or update tests for new logic and bug fixes. Use the repository's existing test tools; run relevant tests, lint, typecheck, and build checks when available.
- Preserve existing data, source attribution, provenance, licensing, accessibility, and deployment constraints.
- Before finishing, inspect the diff and report changed files, commands and actual results, known limitations, and checks not run. Never claim unverified success.
