# Backend scaffold instructions

This directory is a planning/copy scaffold, not a running Next.js app. Read the approved brief and project architecture first, then complete [the project plan](PROJECT-PLAN.json). For static projects mark backend work not applicable with a reason; do not generate a service.

1. Fill in the required capabilities, owners, approved integration points and data boundaries. Put unknowns in openDecisions and get a decision rather than inventing fields or credentials.
2. Materialize only applicable files. Use the existing Next.js App Router project if there is one. Otherwise, initialize a separate project workspace from reviewed, pinned dependencies and generate its lockfile. A file ending in .example or .template remains a placeholder until reviewed.
3. Define versioned request/response/error contracts and synthetic fixtures before connecting the frontend. Agree the change with the frontend owner before changing a contract.
4. Implement approved route handlers, server-side validation, business rules and storage adapters only where needed. Decide authentication, authorization, privacy, retention and logging for the real project before enabling any sensitive capability.
5. Establish declared local lint/typecheck/test/build commands. Test both successful and rejected requests, verify same-shape frontend integration against fixtures and the local implementation, and record results.
6. Use [the site launch procedure](../../standards/site-launch.md) for staging and production. This scaffold cannot grant launch or indexing approval.

Do not invent credentials, fill template data with real records, enable a write endpoint, deploy, or connect a live service merely because a placeholder exists. Do not mark an unexecuted check as passed.
