# Changelog

All notable changes to `@nanokajs/core` will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [3.0.11] — 2026-11-24

### Security

- Update the workspace and generated-project workerd floor to 1.20261225.1. This adds upstream fixes for native stream ownership and in-flight reads, synchronous storage cancellation on execution limits, stopped lazy compilation, and incomplete KV streaming writes. These are local tooling protections; managed Workers patch status is not inferred from this version.

- Require Hono ^4.13.28 for bounded Content-Type media-type checks, HEAD response stream cancellation, and escaping Promise string roots in JSX streaming. Align public peers, development dependencies, onboarding and generated project floors; preserve Zod 4 and public APIs.

- Pin external ws 8.x to 8.23.4 in the workspace and generated project for permessage-deflate payload-limit cleanup and buffered-chunk processing fixes (GHSA-8862-65x6-997w, GHSA-25qv-j4h4-x525). Verify ordinary compressed WebSocket messages; do not run upstream DoS proofs of concept. Bundled upstream copies remain separate.

- Align all native workerd platforms and generated overrides to 1.20261223.1 for stream/RPC reentry and serialization lifetimes, internal-module restrictions, Buffer and MIME bounds, stable GC weak-handle slots, and the upstream SQLite update. Verify ordinary Workers, SQL and transport integration while preserving public APIs, Zod 4, compatibility dates and autogates. Bundled JavaScript dependencies and managed runtimes remain separate.

- Pin external semver 7.x to 7.8.6 for range-parser denial-of-service hardening (GHSA-rfgr-cjwv-66j6), including generated project overrides. Tracked Sharp ranges come from its package metadata; no public HTTP range-parser entrypoint was found. Bundled upstream copies are assessed separately.

- Align workerd 1.20261214.1 for RPC stream cancellation, timer fairness and Rust buffer ownership checks. Update Miniflare 5.20261210.0 so local dispatch preserves caller-supplied request metadata. Keep narrow generated overrides, public APIs and compatibility flags.

- Require Hono ^4.13.27 for wildcard/trailing-slash middleware routing, mounted path forwarding and rejection of multiple Content-Type media values. Align workerd 1.20261211.1, now published to npm, for RPC session teardown, TypeScript stream reentrancy and profiler lifetime fixes. Keep public APIs, Zod 4 and compatibility flags unchanged.

- Align Wrangler 4.173.1, Miniflare 5.20261208.1 and Workers Vitest plugin 1.11.3 for refused WebSocket upgrade cleanup. Pin external Undici 8.14.1 and workerd 1.20261210.1, preserving the existing 7.x fix and native optional platforms. Verify HTTP authority, virtual-file spelling and explicit WebCrypto compatibility boundaries. Generated tooling requires Node 22.19+; public package engines and runtime APIs remain unchanged. Prebundled upstream dependencies are reviewed separately.

- Require Hono ^4.13.23 for constrained-parameter middleware exclusions, inherited method lookup and path-only URL parsing. Add bounded Nanoka middleware regressions while retaining public APIs and Zod 4.

- Require Hono ^4.13.22 for the malformed mount-path guard in published output. Align native workerd and generated overrides to 1.20261125.1 for JIT Promise context tagging, DOMException RPC stack privacy and SIMD Base64 output bounds. Preserve public APIs, compatibility dates and autogates.

- Align Wrangler 4.168.0, Miniflare 5.20261123.1-beta, Workers Vitest plugin 1.9.2 and workerd 1.20261124.2. Update bundled Undici to the upstream security release and apply Rust traced-handle lifetime, native length conversion fail-open exception, detached-input and bridge lifetime fixes. Keep compatibility dates and autogates unchanged.

- Align all workerd resolutions and generated overrides to 1.20261119.1 for repeated RPC callback reentry, per-call Node descriptor isolation, Rust callback trampolines and integer conversion boundaries. Native-object memory reporting remains behind its upstream autogate. Add a bounded local Durable Object/RPC regression.

- Align Wrangler 4.165.0, Miniflare 5.20261118.0-beta, Workers Vitest plugin 1.8.5 and workerd 1.20261118.1 for DigestStream lifetime, Rust tracing/drop, external-memory accounting and delayed RPC token ownership fixes. Pending-stream tracing remains behind the upstream GC autogate; tracked projects do not use standalone clusters.

- Align Wrangler 4.164.0, Miniflare 5.20261117.0-beta, Workers Vitest plugin 1.8.4 and workerd 1.20261117.1 for native string-buffer initialization, Rust bridge guards and delayed RPC token rejection. Upstream reverted #8216 CPU-limit reporting; managed runtime enforcement is not verified here.

- Align Wrangler 4.163.0, Miniflare 5.20261116.0-beta, Workers Vitest plugin 1.8.3 and workerd 1.20261116.1. Bound legacy module-fallback redirects and avoid redundant OAuth refreshes after a sibling updates credentials. Preserve public APIs and compatibility dates.

- Update workerd to 1.20261115.1 for Rust JSG GC-reference bounds and detaching resource references before Drop.

- Align native workerd and generated project overrides to 1.20261114.1 for Rust bridge bounds/ownership checks, continuation lifetime fixes, streaming-tail onset memory accounting, and TS stream output-gate ordering. Preserve public APIs and compatibility dates. Some Rust-only cases have no production callers; native fault/DoS reproduction is not established by JavaScript integration tests.

- Align Wrangler to 4.162.0, Miniflare to 5.20261113.0-beta, the Workers test plugin to 1.8.2, and native workerd to 1.20261113.1. The runtime now rejects cross-request awaits whose owning request has ended, and requires Send for lock-guarded Rust JSG state. Add bounded default/legacy Promise regressions while retaining public APIs and compatibility dates.

- Update Wrangler to 4.161.0 and the Workers test plugin to 1.8.1 for shared Pages/Workers relative-redirect normalization and remote binding session credential selection. Add bounded local redirect regressions without following external locations. Tracked configurations have no custom _redirects or remote:true bindings.

- Update generated Hono to ^4.13.18 and CI Node to 22.23.5. Add bounded validator/body-limit and Node permission regressions. Align native workerd to the published 1.20261112.1, including isolate teardown unbinding, lock-guarded Rust JSG references and deferred cross-context action memory accounting. Outgoing WebSocket queue accounting remains controlled by its upstream autogate; CPU-limit reporting and native races are assessed from upstream tests, not stress-tested locally.

- Require Hono ^4.13.18 in public peers and development dependencies for the November 11 JSON/form media-type validation, body-limit buffering, opt-in static-path decoding, and custom mounted-path fixes. Preserve Zod 4 and public APIs.

- Update Wrangler to 4.160.0 and the Workers test plugin to 1.7.0 for diagnostic-header redaction and local Artifacts credential forwarding fixes. Align native workerd to 1.20261110.1, including request-owned volatile-cache fallback spans, copied stdio input before JavaScript logging callbacks, and corrected BlockList address comparisons. Add bounded address-classification regressions. Tracked configurations do not use volatile caches or Containers; memory-corruption and managed-platform patch status are not established by local tests.

- Update Wrangler to 4.159.0, Workers Vitest plugin to 1.6.1, and Miniflare to 5.20261109.0-beta for bundled Hono, XML, proxy, and browser-installer fixes. Use workerd 1.20261109.1, including reduced tracing-message allocation overhead. Repository tooling already requires Node 22.18+; these upstream tools require Node 22.12+. Declare Node 22.12+ for generated project tooling while preserving published core/scaffolder engines and APIs.

- Bound streaming-tail event memory in local tooling with workerd 1.20261108.1. Upstream now counts queued and unacknowledged events against a per-session limit and supports an optional embedder budget across sessions. Tracked Nanoka configurations do not enable streaming tails; managed Workers limits and deployment state are not established by this update.

- Update the local native runtime to workerd 1.20261107.1 for request-cancellation ownership fixes involving accepted WebSockets and pending response bodies. Add bounded real-HTTP WebSocket echo, close-handshake, and client-disconnect checks; the precise CPU-limit race is covered by upstream native tests rather than this local compatibility check. This does not establish managed Workers patch status.

- Hide D1 binding service/session handles in the local native runtime (fixed since workerd 1.20261106.1). Add a native D1 reflection/query regression to CI. The upstream custom-binding issue does not establish exploitation of a managed Nanoka deployment.

- Update Wrangler to 4.158.0 and Miniflare to 5.20261104.0-beta for bundled dependency security fixes. Update installed undici to 7.30.2 and add an ASCII-whitespace SRI regression. Replace the renamed Workers test integration with @cloudflare/vitest-plugin 1.6.0, keeping Vitest 4 and the same configuration API, to remove the old Miniflare alpha. Align workerd to 1.20261110.1 and retain public APIs, Hono/Zod peers, and unrelated overrides.

## [3.0.10] — 2026-11-02

### Security

- Update workspace and scaffold Wrangler to 4.156.2, including the 4.156.1 fixes for Pages ASSETS directory boundaries, Pages middleware lookup, requested Pages deployment directories, and OAuth callback validation/error rendering. Add a local ASSETS boundary regression to CI. Align all workerd copies and its optional peer to 1.20261102.1, as required by Wrangler, preserving Brotli/RPC/Streams protections, Hono/Zod peers, and other overrides.

## [3.0.9] — 2026-11-01

### Security

- Require Hono ^4.13.16 in public peers, workspace tools, and generated/onboarding applications. This includes the November 1 fixes for wildcard middleware coverage, mounted paths, multipart validation, text/ping CSRF checks, and CSS interpolation. Preserve Zod 4 and all existing overrides. Add behavior regressions through Nanoka for middleware, mounts, form validation, and CSRF composition.

## [3.0.8] — 2026-10-31

### Security

- Update the workspace and scaffold workerd override to 1.20261031.1. When experimental TypeScript Streams are enabled, internal native stream brands and extraction hooks now use V8-private slots instead of reflection-visible symbols. Nanoka's tracked configurations do not enable this experimental feature. This updates local tooling and preserves the earlier RPC and Brotli fixes; it does not establish managed Workers patch status.
- Add a native-runtime regression check for hidden stream internals and ordinary stream operations, with both default and experimental stream implementations.

## [3.0.7] — 2026-10-30

### Security

- Update the workspace and scaffold workerd override to 1.20261030.1. Mixed legacy/enhanced RPC error serialization no longer exposes a callee's stack to an untrusted caller. This updates local development/test tooling; it does not establish the patch state of managed Workers. Keep the Brotli fix and other overrides.
- Add a native-runtime regression check in CI for all four legacy/enhanced RPC serialization pairings, including nested error stacks.

## [3.0.6] — 2026-10-28

### Security

- Raise Wrangler to 4.155.0 in the workspace and generated applications to escape terminal control characters in tail and the main remote-preview printer. A separate retained remote-bindings printer is outside that fix. Scope the pnpm override to older Wrangler 4 releases so Workers test tooling also receives the fix. Keep the workerd Brotli override and public API unchanged.
- Add a scoped esbuild <=0.24.2 override in generated projects for GHSA-67mh-4wv8-2f99. Workspace overrides do not protect applications created outside the workspace. The affected esbuild development server is not used by schema generation.

## [3.0.5] — 2026-10-27

### Security

- Pin the repository and newly scaffolded applications to workerd 1.20261027.1, which builds against Brotli 1.2.1 and fixes CVE-2026-111497 in local Workers tooling. Preserve other dependency overrides and the Zod 4 policy.
- Include a scoped pnpm override and pnpm 9.15.9 in generated package metadata so fresh installs also select the patched native runtime. Existing applications need their own lockfile/tooling update; installing core alone does not update an application's Wrangler.

## [3.0.0] — 2026-10-25

### Changed

- **BREAKING**: Require Zod `^4.6.6`; remove Zod 3 / `zod/v3` support. Upgrade `@hono/zod-validator` to the Zod 4-compatible 0.9 line. Core/scaffolder versions move together to 3.0.0.
- `t.json(schema)` rejects directly supplied schemas from unsupported Zod versions during initialization, including when a package manager installs multiple Zod copies.
- Derived schemas and validator errors now use Zod 4. Consumers must migrate Zod 3-only APIs (for example, `z.record(value)` becomes `z.record(key, value)`) and review Zod 4's stricter UUID/email validation and error format.
- In Zod 4, brands are type-only and no longer make a schema unsupported for OpenAPI. Custom refinements remain marked unsupported and rejected in strict mode.

### Security

- Use the patched Zod 4 parser throughout the dependency graph, including Workers test tooling. Bounded arrays reject oversized inputs before walking their elements. Unbounded inputs still require application-level body and collection limits; a clean audit is not a resource-limit policy.
- Preserve PATCH omission semantics: omitted fields never populate defaults, and serverOnly fields stay excluded from API input/output schemas.
- Require Hono `^4.13.12` as a peer to exclude older releases affected by published Hono advisories. Consumers must update their own Hono installation.

## [2.0.3] — 2026-10-19

### Fixed

- Isolate the CLI default-output test in a private temporary directory with an owned configuration fixture and cleanup. Runtime behavior is unchanged.

## [2.0.2] — 2026-10-19

### Fixed

- Normalize both CLI `bin` paths to avoid misleading npm publication warnings. npm previously retained the commands while stripping the leading `./`; this does not change CLI behavior.
- Verify built tarballs preserve normalized CLI registrations, executable entry points, and working `--help` output before publication.

## [2.0.1] — 2026-10-02

### Security

- Update Hono to 4.13.12 and Vitest to 4.1.11. Pin vulnerable development-tool dependencies (esbuild, Undici, PostCSS, nanoid, fflate, and Miniflare’s Sharp) to patched releases; update the site’s Sharp to 0.35.5. Public APIs and peer dependency ranges are unchanged.

### Changed

- Add missing auth/scaffolder checks and site typechecking to PR CI; synchronize maintenance and development documentation. The scaffolder now recommends patched Hono releases.

## [2.0.0] — 2026-07-18

### Changed

- **BREAKING**: `engines.node` を `>= 20` から `>= 22` に引き上げ（`@nanokajs/core` / `@nanokajs/auth` / `create-nanoka-app` の全パッケージ）。開発ツールチェーン（wrangler 4 / vite 8）が既に Node 22+ を要求しており、宣言を実態に合わせた。ランタイム（Cloudflare Workers）への影響はなし。Node 20 環境でのローカル開発は非サポートとなる。

## [1.13.1] — 2026-07-15

### Changed

- テスト/開発ツールチェーンを一括更新: `wrangler` 3.114 → 4.111、`vitest` 2.1 → 4.1、`@cloudflare/vitest-pool-workers` 0.5 → 0.18（Vite プラグイン方式 `cloudflareTest()` へ移行）。ライブラリ本体（`dist` / 公開 API / peerDependencies）に変更なし。
- monorepo ルートの `pnpm.overrides` から `wrangler <4` / `undici <6` の固定を解除（undici 7 / ws 8.21 / vite 8 / esbuild 0.28 系に更新され、vitest-pool-workers 経由の transitive advisory を解消）。
- monorepo ルートの `pnpm.overrides` に `esbuild >= 0.25.0` を追加（`drizzle-kit` → `esbuild` 0.19.12 / `@esbuild-kit/core-utils` → `esbuild` 0.18.20 が GHSA-67mh-4wv8-2f99 の対象範囲 `<= 0.24.2` に残るため。`drizzle-kit` 0.31 でも `@esbuild-kit` 経由の 0.18.20 は残るので override で恒久解消）。
- `create-nanoka-app` テンプレートの `wrangler` を `^3.80.0` → `^4.111.0` に更新。
- **開発ツールチェーンに Node.js 22 以上が必要**（`wrangler` 4 は `engines.node >= 22`、`vite` 8 は `>= 22.12`）。`create-nanoka-app` のテンプレートに `"engines": { "node": ">=22" }` を追加。`@nanokajs/core` 自体の `engines` は `>= 20` のまま（ランタイムは Cloudflare Workers であり、ライブラリ本体に変更はないため。`>= 22` への引き上げは major 判断として別途検討）。

## [1.13.0] — 2026-07-15

### Changed

- `@libsql/client`（optional peer）の対応範囲を `^0.14.0` から `>=0.14.0 <0.18.0` に拡張。0.17 系（libsql core 0.5 系）で Turso adapter（`createClient` / `execute` / `batch` / CRUD round-trip）の動作をテストで確認済み。既存の 0.14 系ユーザーは peer warning なしでそのまま利用可能。新規利用時の推奨は `@libsql/client@^0.17.4`。開発用 devDependency も `^0.17.4` に更新。

## [1.12.2] — 2026-07-15

### Changed

- `drizzle-kit` の推奨バージョンを 0.31 系に更新（`create-nanoka-app` テンプレートの devDependency を `^0.28.0` → `^0.31.10`、`examples/basic` も `^0.31.10` に追従）。example スキーマで 0.28.1 と 0.31.10 の `drizzle-kit generate` 出力（SQL）がバイト一致すること、および 0.28 世代の既存 journal / snapshot を 0.31 がそのまま読めること（spurious diff なし）を確認済み。`drizzle-orm` は `^0.45.2` のまま変更なし。

## [1.12.1] — 2026-07-02

### Fixed

- リリース CI 修正のための再公開。`1.10.0`〜`1.12.0` は publish ワークフローの `publish-core` ジョブが `examples/basic` の typecheck 前に `@nanokajs/auth` をビルドしておらず、`TS2307 (Cannot find module '@nanokajs/auth')` で publish が中断し npm 未公開だった。ライブラリ本体のコード変更はなく、`1.12.0` と機能的に同一。

## [1.12.0] — 2026-06-06

### Added

- `findOne` / `update` / `delete` の `idOrWhere` に Drizzle `SQL` 式を渡せるよう対称化（`findMany` / `findAll` の `where: SQL` と同等）。`Session.delete(inArray(Session.table.id, chunk))` のように D1 バインド上限（100）回避の `inArray` チャンク分割が Model API で書けるようになった。
- `Where` 値型に最小 `{ in: [...] }` 演算子を追加（`WhereValue<T>` 型として export）。`findMany` / `findAll` / `findOne` / `update` / `delete` 全 where 経路で一貫して使える。空配列 `{ in: [] }` は 0 行マッチ。json フィールドの値が `{ in: [...] }` 形でも型上は演算子と区別できないが、ランタイムでは json フィールドは常に等値比較される。
- `WhereValue<T>` 型を `@nanokajs/core` から export。

### Notes

- 後方互換。PK スカラー・等値 AND オブジェクト・空 where 400 ガード・prototype pollution ガードは従来どおり動作する。
- サポートする演算子オブジェクトは `in` のみ（escape hatch 対称化）。`and / or / lt / gt / like` はDrizzle 式か `app.db` で書く。

## [1.11.0] — 2026-06-05

### Added

- `t.timestamp().defaultNow()` — timestamp フィールドに DB の `DEFAULT` 句として現在時刻（epoch ミリ秒）を設定する糖衣。`nanoka generate` は `sql` `` `(cast((julianday('now') - 2440587.5)*86400000 as integer))` `` を `.default(...)` に出力し、`timestamp_ms` 列（epoch ms 整数）と整合する。`CURRENT_TIMESTAMP`（text を返す）は使わない。関数 default（`default(() => new Date())`）と異なり生成 SQL に `DEFAULT` 句が出力され、`nanoka generate` の警告が出ない。`inputSchema('create')` で省略可能（DB が値を埋める）。クライアントに値の設定を一切許さない場合は `readOnly()` を併用する。

### Changed

- `create-nanoka-app` のデフォルトテンプレート（`posts.ts`）の `createdAt` を `t.timestamp().defaultNow().readOnly()` に更新。

## [1.10.2] — 2026-05-23

### Security

- `hono` を 4.12.16 → 4.12.22 に更新（JSX SSR の CSS Declaration Injection / Cache Middleware の `Vary` 無視に関する moderate advisory 2 件を解消）。core では該当機能を使用していないため実害低だが defense-in-depth として bump。
- `pnpm.overrides` の `devalue` を `>=5.6.4` → `>=5.8.1`（Svelte `devalue` の sparse array deserialization DoS advisory を解消）。

### Changed

- devDep / 内部依存の lockfile を caret 範囲内の最新へ追従（`@hono/zod-validator` 0.4.0 → 0.4.3、`jiti` 2.6.1 → 2.7.0、`@cloudflare/workers-types`、`@types/node`、`tsup` 等）。peerDependencies の範囲は変更なし。

## [1.8.0] — 2026-05-06

### Added

- Depth-1 relation eager loading via `findMany(adapter, { limit, with })` and `findOne(adapter, idOrWhere, { with })`.
- Typed `WithOptions`, `WithResult`, `RelationKeys`, and `FindOneOptions` exports for relation query results.
- Runtime `with` validation for relation eager loading.
- Bidirectional relation graphs are supported for depth-1 eager loading.

### Notes

- Relation loading follows the documented parent query + relation query + JavaScript grouping strategy; nested eager loading and recursive relation graph traversal remain out of scope.

## [1.6.0] — 2026-05-05

### Added

- `Model.findAll(adapter, options?)` — fetches all rows without a LIMIT clause. Options support `offset`, `orderBy`, and `where` (plain object or Drizzle SQL expression). For batch processing / admin tooling; apply an app-level size guard when used in request handlers.
- `FindAllOptions<Fields>` type exported from `@nanokajs/core`.

### Changed

- `findMany` no longer enforces a `MAX_LIMIT = 100` runtime cap. Calling `findMany(adapter, { limit: 1000 })` now executes normally. The type-level requirement that `limit` is a required parameter is unchanged.

## [1.5.0] — 2026-05-04

### Added

- `findMany` の `where` に Drizzle SQL 式（`like`、`or`、`gt` 等）を渡せるオーバーロードを追加。plain object（等価 AND）と `SQL` 式の両方を受け付ける。
- `Model.toResponseMany(rows)` — row 配列に field policy を一括適用するヘルパ。

## [1.4.0] — 2026-05-04

### Changed

- `create-nanoka-app` のテンプレートを `wrangler.toml` から `wrangler.jsonc` 形式に変換。
- `.gitignore` の生成を npm publish 対応に修正（`node_modules` 等が正しく除外される）。

## [1.3.0] — 2026-05-04

### Added

- `t.uuid().primary().readOnly()` に暗黙 UUID 自動生成を追加。`create` 呼び出し時に id を省略すると自動的に `crypto.randomUUID()` が設定される。

## [1.2.0] — 2026-05-04

### Added

- route 定義に inline `{ openapi: {...} }` を渡せる短縮 API を追加。`app.post(path, { openapi: metadata }, ...handlers)` の形式で OpenAPI メタデータをルートと同じ場所に記述できる。

## [1.1.0] — 2026-05-04

### Added

- Unified migration workflow: `nanoka generate` now automatically runs `drizzle-kit generate` when `drizzle.config.ts` (or `.js` / `.mjs`) is detected in the working directory.
- `--apply --db <name>` flag: runs the full pipeline (schema generation → `drizzle-kit generate` → `wrangler d1 migrations apply --local`) in one command.
- `--remote` flag: used with `--apply` to apply migrations remotely instead of locally.
- `--no-migrate` flag: skips `drizzle-kit generate`, running schema generation only.
- `--package-manager <pm>` flag: controls how sub-commands are invoked (`npx` default, `pnpm`, `npm`, `yarn`, `bun`).
- `NanokaConfig.migrate` field: optional config for `drizzleConfig`, `database`, and `packageManager` — can supply `--db` and `--package-manager` defaults via `nanoka.config.ts`.

## [1.0.2] — 2026-05-03

### Added

- Turso/libSQL adapter via `@nanokajs/core/turso`.
- Route-level OpenAPI metadata registration and OpenAPI 3.1 document generation.
- Swagger UI middleware.
- `create-nanoka-app` package for scaffolding minimal Nanoka projects.

### Documentation

- Reclassified the above as shipped 1.x features rather than future Phase 2/3 candidates.

## [1.0.0] — 2026-05-03

### Stable API surface

The following public APIs are now considered stable. Breaking changes to these
will require a major version bump per SemVer.

**Field DSL**
- `t.string()`, `t.uuid()`, `t.integer()`, `t.number()`, `t.boolean()`, `t.timestamp()`, `t.json(zodSchema?)`
- Modifiers: `.primary()`, `.unique()`, `.optional()`, `.default(fn)`, `.min(n)`, `.max(n)`, `.email()`
- Policies: `.serverOnly()`, `.writeOnly()`, `.readOnly()`

**Model API**
- `defineModel(name, fields)`, `app.model(name, fields)`
- Schema derivation: `Model.schema(opts?)`, `Model.inputSchema('create' | 'update', opts?)`, `Model.outputSchema(opts?)`
- Validator: `Model.validator(target, opts | preset, hook?)` — presets: `'create'`, `'update'`
- Response shaping: `Model.toResponse(row)`
- Field accessor (typo-safe): `Model.schema({ pick: f => [f.fieldName] })`, `{ omit: f => [f.fieldName] }`
- CRUD: `Model.findMany({ limit, offset?, orderBy? })` (`limit` required), `Model.findOne`, `Model.create`, `Model.update`, `Model.delete`
- Escape hatch: `app.db` (raw Drizzle), `app.batch(...)` (D1 batch)

**Adapter**
- `d1Adapter(env.DB)`, `Adapter` interface

**OpenAPI seed**
- `Model.toOpenAPIComponent()`, `Model.toOpenAPISchema(usage)`

**Router**
- `nanoka<E extends Env = BlankEnv>(adapter)` (Hono-compatible)

**CLI**
- `nanoka generate` (model → Drizzle schema codegen)

**Config**
- `defineConfig` from `@nanokajs/core/config`

### Added

- Field policies (`serverOnly`, `writeOnly`, `readOnly`) for API boundary control — Phase 2A / M1
- Purpose-specific schemas: `Model.inputSchema('create' | 'update')`, `Model.outputSchema()` — M1
- Validator presets: `Model.validator('json', 'create')`, `Model.validator('json', 'update')` — M1
- `Model.toResponse(row)` for explicit response shaping — M1
- `t.json(zodSchema)` runtime validation via Zod — M1
- Field accessor API (`{ pick: f => [...] }`) for typo-safe schema options — M2
- Zod 4 support: `peerDependencies.zod: ^3.23.0 || ^4.0.0` — M2
- Precise create/update input types: `CreateInput<Fields>` reflects `readOnly` / `default` / `optional` / `primary` — M2
- OpenAPI component generation per model: `Model.toOpenAPIComponent()` — M3

### Changed

- `peerDependencies.zod` widened from `^3.23.0` to `^3.23.0 || ^4.0.0` (not a breaking change for v3 users)
- `Nanoka` is now `Nanoka<E extends Env = BlankEnv> extends Hono<E>` (not a breaking change due to default)

### Notes

- **OpenAPI seed scope**: `toOpenAPIComponent()` / `toOpenAPISchema()` generate documentation /
  component seed output derived from a representative subset of Zod types. They are not intended
  as the enforcement source for API gateways or client-side validators. The runtime source of truth
  for validation remains the Zod schema returned by `inputSchema()` / `outputSchema()`.
- **Not in 1.0.0** (planned for 1.x): relations (`hasMany` / `belongsTo`), Turso / libSQL adapter,
  `create-nanoka-app` scaffolder, route-level OpenAPI + Swagger UI, VSCode extension.

## [0.1.x] — pre-1.0

Pre-1.0 development. See [git history](https://github.com/nanokajs/nanoka/commits/main) for details.
