# AI Engineering Contract

These rules apply to every AI coding agent working in this repository. Follow the repository's existing architecture and documented constraints.

## Required workflow
1. Before editing, inspect the relevant source files, repository structure, configuration, dependencies, scripts, and existing tests. Verify APIs against installed package versions and existing usage; never guess library APIs.
2. Before implementation, provide a concise plan listing: files to inspect/change, intended changes, data structures and contracts, edge cases, risks, and tests/validation commands. Do not write implementation code until the user approves the plan when scope or architecture is material or ambiguous. For a narrow, unambiguous change, present the plan first and proceed only when the request clearly authorizes implementation.
3. State assumptions explicitly. If a missing requirement materially affects correctness, ask one focused question rather than silently choosing. Never claim an action, test, deployment, or integration succeeded without evidence.
4. Make the smallest change that fully solves the request. Do not refactor unrelated code, rename unrelated files, alter public interfaces, or add dependencies without a demonstrated need and approval.
5. Never leave TODO/FIXME stubs, empty implementations, placeholder content, fabricated API calls, or mock/sample data in production paths. Test fixtures may use synthetic data only when clearly isolated from production.
6. Preserve existing data, provenance, attribution, licensing, accessibility, and deployment constraints. Do not invent facts, sources, records, or completeness claims.

## Type safety and reliability
- Follow the language and conventions already used in the project.
- For TypeScript, enforce strict compiler settings and do not use `any`; prefer precise types, `unknown` with narrowing, discriminated unions, and explicit return types where useful.
- Do not migrate JavaScript projects to TypeScript unless explicitly requested.
- Validate untrusted input at system boundaries. Handle nullability, malformed data, network failures, and expected failure states explicitly.
- Never use empty `catch` blocks or swallow errors. Add actionable context when rethrowing or reporting errors; do not expose secrets.
- Check package manifests, lockfiles, installed versions, and existing project patterns before adding or changing a dependency or API integration.

## Tests and verification
- Add or update unit, integration, or end-to-end tests for every new behavior and bug fix, using the project's existing test stack where available.
- If no test framework exists, first identify the lightest reliable validation approach compatible with the project; propose adding a test framework before introducing substantial new logic.
- Run relevant tests plus available lint, typecheck, and build commands. For static projects, validate the actual browser-facing behavior and data loading using the project's documented local server.
- Do not weaken, skip, or delete tests to make a change pass. Report commands run, results, failures, and any checks not run.
- Review the final diff for scope creep, regressions, secrets, generated artifacts, and accidental data loss.

## Completion report
Summarize changed files and behavior, tests and commands with outcomes, known limitations, and any follow-up requiring user approval. Never report unverified deployment or production behavior as complete.
