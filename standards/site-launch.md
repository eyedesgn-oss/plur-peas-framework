# Website launch procedure

This procedure applies to static hosting, managed runtimes and VPS deployments. Apply the checks that fit the chosen profile. A check may be marked not applicable only with a reason; never report an unexecuted check as passed.

## 1. Prepare and record the release candidate

- Record the approved revision, target environment, release owner, validation evidence and last recoverable version. Ship a clean build from that exact revision and its lockfile. Run the declared lint, type, unit/integration and build checks; inspect the rendered site separately.
- Publish only the intended build artifact. Verify its revision and integrity. Keep environment values, working files, source credentials, logs, database backups and private assets out of the artifact.
- Choose the smallest approved runtime. Static builds need no application service or database. For managed runtime or VPS deployment, isolate the site, use a dedicated least-privilege identity, verify the target independently and keep databases, internal ports and private storage out of public reach.
- Record how to revert the application. If a data or schema change is involved, separately approve the migration and obtain independently verified backups and a restore plan. Application rollback does not roll back data.

## 2. Verify an isolated staging preview

- Verify HTTPS, expected pages and a real 404, assets, internal links, desktop and mobile layouts, keyboard/focus behavior and the main user journeys. Check metadata, canonical URLs and sitemap according to the agreed publication state.
- For a closed preview: verify that anonymous users cannot fetch the page or protected assets and that authorized access works. Test unauthenticated admin and API responses when present. Set noindex separately; it is not access control.
- Use only synthetic inputs. If forms are in scope, verify validation, duplicate handling as specified, confirmation and error states, destination/persistence and role permissions. Keep real submissions, live notifications and uploads disabled unless independently approved.
- If attachments are required, approve privacy, consent and retention; enforce file size/type and rate limits on the server, store files privately and test role-based download. Document what inspection is actually configured; format checks do not replace malware scanning. Don't include private attachments in notifications.

## 3. Publish only after explicit approval

- Record separate decisions for public access, indexing, real form intake, notifications, attachments and migrations where applicable. A staging approval does not grant any of them.
- Use the approved release workflow. Serialize deployments, confirm the artifact maps to the approved revision and change only this site's resources. Keep the prior safe release recoverable.
- After deployment, verify the served release identity, HTTPS, key routes and assets, 404, access/indexing policy and authorized user journeys. Do not send real customer data as a smoke test. Verify notifications only through an approved controlled destination.
- If mandatory smoke checks fail, restore the previous application release via the pre-approved procedure and verify it live. Escalate data recovery independently. Record the observed failure, recovery, remaining risk and checks rerun.

## Release record

For each release record: revision, artifact identity, environment, approvals, timestamp, checks and results, verified live URL, rollback checkpoint, and follow-up owner when a check is deferred. Real values belong in the authorized project workspace, never in this template.
