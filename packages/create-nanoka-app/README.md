# create-nanoka-app

Create a new Nanoka (Hono + Drizzle + D1) project in seconds.

## Requirements

- **Node.js 22.19 or later for generated project tooling.** Wrangler 4.173 and Miniflare require Node 22.19+, so generated projects declare `"engines": { "node": ">=22.19" }`. Use a security-patched runtime (Node 22.24.0+ in the 22.x line). The scaffolder package itself retains `engines.node >=22`.

Use a security-patched Node.js release: 22.24.0+ in the 22.x line, or a patched
supported newer line. The engine range is a feature floor, not a security guarantee.

## Usage

```bash
pnpm create nanoka-app my-app
# or
npx create-nanoka-app my-app
```

## Getting started

After scaffolding:

```bash
cd my-app
pnpm install
pnpm exec nanoka generate
pnpm exec drizzle-kit generate
pnpm dev
```

Generated projects require Hono `^4.13.28`, including the November 11 JSON/form media-type, body-limit,
opt-in static-path, and custom mount-path fixes. Existing applications must update their own Hono
dependency and lockfile; the scaffolder does not rewrite them.
Hono 4.13.22 keeps the malformed mounted-path guard in published output ([upstream fix](https://github.com/honojs/hono/pull/5675)); update existing consumers as well as newly generated apps.
Hono 4.13.28 also fixes [constrained middleware exclusions](https://github.com/honojs/hono/security/advisories/GHSA-586x-c76g-h528), [inherited HTTP method lookup](https://github.com/honojs/hono/security/advisories/GHSA-656w-x92q-369m), and [path-only request URLs on Bun](https://github.com/honojs/hono/security/advisories/GHSA-mhwf-w6q6-q58w).

Hono 4.13.28 additionally fixes [Content-Type validation cost](https://github.com/honojs/hono/security/advisories/GHSA-fp85-3h2p-83r3), [HEAD stream cancellation](https://github.com/honojs/hono/security/advisories/GHSA-mw99-gmf7-9h45), and [Promise-root HTML escaping](https://github.com/honojs/hono/security/advisories/GHSA-c3fr-c59r-vjqg).

## Local Workers runtime security

Nanoka 3.0.10 scaffolds and this repository require workerd 1.20261102.1 or later, which
[fixes RPC error stack disclosure between legacy and enhanced serializers](https://github.com/cloudflare/workerd/pull/8087).
This pin updates local multi-Worker RPC tooling. Existing applications must update
their own override and lockfile. Cloudflare controls managed Workers patching;
this local pin does not verify it.

The current runtime also [hides native TypeScript Stream handles from JavaScript reflection](https://github.com/cloudflare/workerd/pull/8095).
This affects the experimental `typescript_implemented_streams` implementation;
Nanoka's tracked application configurations do not enable it. The override keeps
local tooling patched if that feature is enabled separately. It does not enable
the feature or establish a production exploit.

Use Wrangler 4.156.2 or later, including the 4.156.1 fixes for Pages asset
directory boundaries, OAuth callback state/error handling, and Pages middleware
path normalization. See the [security-related upstream release](https://github.com/cloudflare/workers-sdk/releases/tag/wrangler%404.156.1).
Nanoka's tracked applications use explicit Worker configurations. The Pages
ASSETS helper is still available through development tooling and is regression
tested using synthetic local files.

Wrangler 4.155.0 introduced escaped terminal controls in Worker/Pages tail
and the main remote-preview log printer. Existing applications must update their
own Wrangler dependency and lockfile; updating core alone does not update it.
Wrangler still contains a separate retained remote-bindings printer that
forwards controls unchanged. See the [upstream tail fix](https://github.com/cloudflare/workers-sdk/pull/16526)
for its scope; this update does not cover every logging path.

Generated projects pin pnpm 9.15.9 and include a scoped pnpm override for
workerd 1.20261102.1 (Brotli 1.2.1), addressing
[CVE-2026-111497](https://github.com/google/brotli/releases/tag/v1.2.1).
Keep these overrides until your Wrangler/Miniflare dependencies themselves require
a patched workerd. Existing projects must update their own tooling and lockfile;
upgrading the scaffold CLI does not rewrite existing projects.

Generated projects also override esbuild <=0.24.2 to 0.28.2 to cover drizzle-kit's
legacy build helper ([GHSA-67mh-4wv8-2f99](https://github.com/evanw/esbuild/security/advisories/GHSA-67mh-4wv8-2f99)).
Schema generation does not use the affected development-server feature.
