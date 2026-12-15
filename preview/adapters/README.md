# Preview and staging adapters

These are manual, synthetic-data examples. They do not connect to a VPS, publish an artifact, enable indexing, configure DNS, send notifications, or create a release. See [website launch](../../standards/site-launch.md) for approval gates. Keep artifacts and logs outside the source tree. No example needs an API key.

## Local review

For the existing dynamic briefing demo (from the repository root):

```sh
node examples/serve-brief-screen.mjs
```

Open the loopback URL printed by the server. Try two branches of the brief; inspect the differing question sets and resulting output. Only use synthetic answers. Stop with Ctrl+C.

For the Next.js starter, use Node 24 and run:

```sh
cd examples/website-starter
npm ci
npm run build
npm run start -- --hostname 127.0.0.1 --port 3030
```

Open http://127.0.0.1:3030/. This runs the production build on the local machine, not a public release. Check the home page, expected asset loads and a real 404 for an unknown route. Check the rendered responsive and keyboard states separately. Document the exact starter commit and the commands that actually passed.

## Optional Linux staging: Node container plus loopback Nginx

Requirements: a dedicated authorized staging host, Docker Engine with Compose, and (optionally) host Nginx. These commands are examples for a Linux shell from the root of a clean checkout. Use a reviewed, committed starter revision; the uncommitted working tree is not included. Do not copy the whole repository, credentials, local configuration or real briefs into the image context. Review the archive listing and contents before building; a Git archive is a scope filter, not a secret scanner. The starter imports the Web Core module; the build context explicitly includes only the starter directory and that module with repository-relative paths. Pin a reviewed Node digest in both Dockerfile stages before adopting for repeatable staging releases.

```sh
revision=$(git rev-parse --verify HEAD)
export WEBSITE_IMAGE="web-framework-staging:$revision"
context=$(mktemp -d)
git archive --format=tar --output="$context/starter.tar" "$revision" examples/website-starter packages/web-core/index.mjs
tar -tf "$context/starter.tar"
mkdir "$context/source"
tar -xf "$context/starter.tar" -C "$context/source"
# Stop and inspect the context here. Do not proceed if it contains private data or secrets.
docker build -f preview/adapters/Dockerfile -t "$WEBSITE_IMAGE" "$context/source"
docker image inspect "$WEBSITE_IMAGE" --format '{{.Id}}'
docker compose -p web-framework-preview -f preview/adapters/compose.yaml config --quiet
docker compose -p web-framework-preview -f preview/adapters/compose.yaml up -d --wait --wait-timeout 90
curl -fsS http://127.0.0.1:3030/ -o /dev/null
curl -sS -o /dev/null -w '%{http_code}\n' http://127.0.0.1:3030/not-a-real-page
```

The second HTTP check should report `404`. The app port is bound only on the host's IPv4 loopback; verify that no external socket exposes it. The root health check is a startup test only. Compose never pulls an image or starts on boot by default. Remove the temporary build context using your approved local cleanup process after verification.

For optional proxy smoke testing, first choose an unused port and include the example server block only in a dedicated staging Nginx configuration. Do not write to an unrelated service's configuration. Run `nginx -t` with that configuration before the approved reload, and verify:

```sh
curl -fsSI -H 'Host: preview.example.invalid' http://127.0.0.1:8080/
curl -sS -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8080/
```

Expect a successful page with `X-Robots-Tag: noindex, nofollow` and `X-Content-Type-Options: nosniff` for the first check, and `421` for the unrecognized host. Neither noindex nor the host check is authentication. Do not change these bindings to a public listener just to share a preview. Internet access requires a separately approved isolated HTTPS and access-control layer covering pages, assets and APIs; verify anonymous denial before sharing. Add and test the application's own CSP before public release; this Nginx example intentionally does not guess the starter's policy.

## Recovery

Record the source revision, reviewed image ID (or registry digest), host/port, approval, validation results and a prior known-good local image **before** any approved switch. To restore the app, set `WEBSITE_IMAGE` to the retained prior local image tag or digest, verify its ID against the release record, and rerun the same Compose command and smoke checks. Keep tags immutable and do not prune the previous image during validation. If no approved prior release exists, stop this example project with `docker compose -p web-framework-preview -f preview/adapters/compose.yaml down` while the current `WEBSITE_IMAGE` is set. This example does not deliver zero-downtime switching and does not restore DNS, proxy settings, secrets, databases or schema changes.
