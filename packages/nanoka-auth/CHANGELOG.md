# Changelog

All notable changes to `@nanokajs/auth` will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.1.7] — 2026-11-13

### Security

- Align local native workerd to 1.20261225.1 for the upstream stream ownership and execution-cancellation fixes; authentication APIs and public peers are unchanged.

- Require Hono ^4.13.28 for bounded Content-Type media-type checks, HEAD response stream cancellation, and escaping Promise string roots in JSX streaming. Align public peers, development dependencies, onboarding and generated project floors; preserve Zod 4 and public APIs.

- Pin external ws 8.x to 8.23.4 in the workspace and generated project for permessage-deflate payload-limit cleanup and buffered-chunk processing fixes (GHSA-8862-65x6-997w, GHSA-25qv-j4h4-x525). Verify ordinary compressed WebSocket messages; do not run upstream DoS proofs of concept. Bundled upstream copies remain separate.

- Align all native workerd platforms and generated overrides to 1.20261223.1 for stream/RPC reentry and serialization lifetimes, internal-module restrictions, Buffer and MIME bounds, stable GC weak-handle slots, and the upstream SQLite update. Verify ordinary Workers, SQL and transport integration while preserving public APIs, Zod 4, compatibility dates and autogates. Bundled JavaScript dependencies and managed runtimes remain separate.

- Pin external semver 7.x to 7.8.6 for range-parser denial-of-service hardening (GHSA-rfgr-cjwv-66j6), including generated project overrides. Tracked Sharp ranges come from its package metadata; no public HTTP range-parser entrypoint was found. Bundled upstream copies are assessed separately.

- Align workerd 1.20261214.1 for RPC stream cancellation, timer fairness and Rust buffer ownership checks. Update Miniflare 5.20261210.0 so local dispatch preserves caller-supplied request metadata. Keep narrow generated overrides, public APIs and compatibility flags.

- Require Hono ^4.13.27 for wildcard/trailing-slash middleware routing, mounted path forwarding and rejection of multiple Content-Type media values. Align workerd 1.20261211.1, now published to npm, for RPC session teardown, TypeScript stream reentrancy and profiler lifetime fixes. Keep public APIs, Zod 4 and compatibility flags unchanged.

- Align Wrangler 4.173.1, Miniflare 5.20261208.1 and Workers Vitest plugin 1.11.3 for refused WebSocket upgrade cleanup. Pin external Undici 8.14.1 and workerd 1.20261210.1, preserving the existing 7.x fix and native optional platforms. Verify HTTP authority, virtual-file spelling and explicit WebCrypto compatibility boundaries. Generated tooling requires Node 22.19+; public package engines and runtime APIs remain unchanged. Prebundled upstream dependencies are reviewed separately.

- Require Hono ^4.13.23 for constrained-parameter middleware exclusions, inherited method lookup and path-only URL parsing. Add bounded Nanoka middleware regressions while retaining public APIs and Zod 4.

- Require Hono ^4.13.22 for the malformed mount-path guard in published output. Align native workerd and generated overrides to 1.20261125.1 for JIT Promise context tagging, DOMException RPC stack privacy and SIMD Base64 output bounds. Preserve public APIs, compatibility dates and autogates.

- Align the Workers development/test runtime to Wrangler 4.168.0, Vitest plugin 1.9.2 and workerd 1.20261124.2, including upstream bundled Undici security fixes.

- Align the Workers development/test native runtime to workerd 1.20261119.1 for RPC reentry and Node descriptor isolation fixes.

- Align the Workers development/test runtime to Wrangler 4.165.0, Vitest plugin 1.8.5 and workerd 1.20261118.1 for GC lifetime and memory-accounting fixes.

- Align the Workers development/test runtime to Wrangler 4.164.0, Vitest plugin 1.8.4 and workerd 1.20261117.1 for native string and bridge fixes.

- Align Wrangler to 4.163.0, Workers Vitest plugin to 1.8.3 and workerd to 1.20261116.1 for module-fallback redirect bounds and OAuth refresh snapshot consistency.

- Align Wrangler to 4.162.0, Miniflare to 5.20261113.0-beta, the Workers test plugin to 1.8.2, and native workerd to 1.20261113.1. The runtime now rejects cross-request awaits whose owning request has ended, and requires Send for lock-guarded Rust JSG state. Add bounded default/legacy Promise regressions while retaining public APIs and compatibility dates.

- Update Wrangler to 4.161.0 and the Workers test plugin to 1.8.1 for shared Pages/Workers relative-redirect normalization and remote binding session credential selection. Add bounded local redirect regressions without following external locations. Tracked configurations have no custom _redirects or remote:true bindings.

- Require Hono ^4.13.18 in public peers and development dependencies for the November 11 JSON/form media-type validation, body-limit buffering, opt-in static-path decoding, and custom mounted-path fixes. Preserve Zod 4 and public APIs.

- Update development Wrangler to 4.160.0 and the renamed Workers test integration to @cloudflare/vitest-plugin 1.7.0 for bundled dependency security fixes. Authentication APIs and session behavior are unchanged.

## [2.1.6] — 2026-11-02

### Security

- Update development Wrangler to 4.156.2 for the Pages and OAuth tooling security fixes. Authentication APIs, Hono peers, and session behavior are unchanged.

## [2.1.5] — 2026-11-01

### Security

- Require Hono ^4.13.16 in public peers and development dependencies so wildcard routing cannot skip authentication middleware. Add missing-token regression cases for wildcard routes and encoded line terminators. JWT/session APIs are unchanged.

## [2.1.4] — 2026-10-28

### Security

- Update development-only Wrangler to 4.155.0 for escaped terminal control characters in tail and the main remote-preview printer. Authentication behavior and peer dependencies are unchanged.

## [2.1.0] — 2026-10-25

### Added

- Accept `@nanokajs/core` 3.x as a peer, in addition to existing 1.x/2.x ranges. Auth remains independently versioned; core 3 applications require Zod 4.6.6+.

### Security

- Require Hono `^4.13.12` as a peer to exclude older releases affected by published Hono advisories. Authentication behavior is unchanged.

## [2.0.1] — 2026-10-02

### Security

- Refresh Hono and Vitest development dependencies and pin vulnerable transitive development dependencies to patched releases. Public APIs and peer dependency ranges are unchanged.

### Changed

- Run auth tests and typechecking in PR CI, in addition to the existing release checks.

## [2.0.0] — 2026-07-18

### Changed

- **BREAKING**: `engines.node` を `>= 20` から `>= 22` に引き上げ（core / create-nanoka-app と同時実施）。開発ツールチェーン（wrangler 4 / vite 8）が既に Node 22+ を要求しており、宣言を実態に合わせた。ランタイム（Cloudflare Workers）への影響はなし。

## [1.6.3] — 2026-07-15

### Changed

- テスト/開発ツールチェーンを一括更新: `wrangler` 3.114 → 4.111、`vitest` 2.1 → 4.1、`@cloudflare/vitest-pool-workers` 0.5 → 0.18（Vite プラグイン方式 `cloudflareTest()` へ移行）。ライブラリ本体（`dist` / 公開 API / peerDependencies）に変更なし。

## [1.6.2] — 2026-05-23

### Security

- `hono` を 4.12.16 → 4.12.22 に更新（JSX SSR の CSS Declaration Injection / Cache Middleware の `Vary` 無視に関する moderate advisory 2 件を解消）。auth では該当機能を使用していないため実害低だが defense-in-depth として bump。

### Changed

- devDep の lockfile を caret 範囲内の最新へ追従（`@cloudflare/workers-types`、`@types/node`、`tsup`、`vitest` 等）。peerDependencies の範囲は変更なし。

## [1.6.1] — 2026-05-23

### Security

- `refreshHandler` で `verify()` に渡す前の refresh token 文字列長に 4096 文字の上限を導入。cookie / body 双方の経路に適用。閾値超過時は 401 を返す。巨大入力で base64 デコードに CPU を消費させる攻撃面を defense-in-depth として遮断（Issue #107）。

## [1.6.0] — 2026-05-17

### Added

- `BlacklistStore` interface に optional な `addWithSubject(jti, sub, expiresAt)` / `hasForSubject(jti, sub)` を追加。実装すれば `refreshHandler` が自動で sub 一致チェックを行い、jti 単独でのログアウト攻撃に対する防御の深さが向上する。既存実装は無影響（後方互換）。

### Security

- `kvBlacklistStore` のキーを生 jti から `SHA-256(jti)` ハッシュへ変更。KV `list()` での jti 列挙を遮断。
- `kvBlacklistStore` に `addWithSubject` / `hasForSubject` を実装。値に sub を JSON 形式で格納。
- `refreshHandler` の `HTTPException(401, …)` から `cause` プロパティを削除し、verify 内部エラーがユーザーカスタム `onError` 経由でレスポンスに漏洩するリスクを遮断。`middleware()` 側も同様の対応。サーバー側ログには `console.warn` で残す。
- `refreshHandler` で cookie モードの空文字列 (`refresh_token=`) を `undefined` と同等扱いし、適切な fallback / 401 経路へ振り分ける。
- `refreshHandler` で `payload.jti` の長さ上限 256 文字、文字種 `[A-Za-z0-9_-]+` の検証を追加。KV キー上限と異常値混入対策。
- `jwt.ts` の `verify()` で `alg` 検証順序を整理。`'none'` を大文字小文字非依存で拒否してから `'HS256'` ホワイトリストを適用。

### Breaking notes

- 既存の `kvBlacklistStore` で v1.5.x 以前に格納された KV エントリ（生 jti キー）は v1.6.0 移行後に無効化される。Workers 移行後、blacklist は実質クリア状態となる。短命なエントリ（refresh token TTL 期間内）のみ影響するため、ほとんどのユーザーは追加対応不要。

## [1.5.1] — 2026-05-10

### Fixed

- `authMiddleware`: reject tokens without `type: 'access'` claim. Previously a refresh token passed via `Authorization: Bearer` could pass through standalone `authMiddleware`, since the `type` claim check was only present in `createAuth().middleware()`. Now both code paths enforce `payload.type === 'access'` and return 401 otherwise. Affects users of standalone `authMiddleware` only; `createAuth().middleware()` was unaffected. Security fix; aligns runtime with the behavior already documented in the README.

<!--
[1.5.0] entry is missing here. v1.5.0 changes shipped without a changelog entry; the gap will be backfilled in a follow-up. See git history for the v1.5.0 release.
-->

## [1.4.0] — 2026-05-07

### Added

- `CookieOptions` interface and `cookie?` field on `CreateAuthOptions`.
  - `loginHandler()`: when `cookie` is set, writes `access_token` and `refresh_token` as `Set-Cookie` headers (`HttpOnly`, `SameSite=Lax`, `Secure` by default) and returns `{ ok: true }` instead of tokens in the body.
  - `refreshHandler()`: when `cookie` is set, reads the refresh token from the cookie (falls back to `body.refreshToken` if absent); on success writes the new access token via `Set-Cookie` and returns `{ ok: true }`.
  - All cookie attributes (`httpOnly`, `sameSite`, `secure`, `path`, `accessTokenName`, `refreshTokenName`) are configurable with sensible secure defaults.
  - Omitting `cookie` preserves the existing JSON body behavior — no breaking change.

## [1.3.0] — 2026-05-07

### Added

- `createAuth(opts)` — factory that returns `loginHandler()`, `refreshHandler()`, and `middleware()` from a single configuration object.
  - `loginHandler()`: validates credentials against a `NanokaModel`, issues HS256 access and refresh tokens. Applies a timing-safe dummy hash comparison when the identifier is not found.
  - `refreshHandler()`: accepts a refresh token and issues a new access token. Rejects access tokens used as refresh tokens.
  - `middleware()`: thin wrapper around `authMiddleware({ secret })`.
  - Configurable `hasher` (defaults to `pbkdf2Hasher`), `jwt.expiresIn` (default 900 s), and `jwt.refreshExpiresIn` (default 604 800 s).

## [1.2.0] — 2026-05-06

### Added

- `authMiddleware({ secret })`: Hono Bearer token validation middleware with generics + Hono `Variables` support.

## [1.1.0] — 2026-05-05

### Added

- `sign` / `verify`: HS256 JWT utilities using `crypto.subtle` (zero-dependency).

## [1.0.0] — 2026-05-04

### Added

- `Hasher` interface (`hash` / `verify`).
- `pbkdf2Hasher`: zero-dependency PBKDF2 implementation using `crypto.subtle` (SHA-256, 310 000 iterations, timing-safe comparison).
