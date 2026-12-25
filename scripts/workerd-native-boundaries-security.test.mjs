import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { test } from 'node:test'

const coreRequire = createRequire(new URL('../packages/nanoka/package.json', import.meta.url))
const wranglerRequire = createRequire(coreRequire.resolve('wrangler/package.json'))
const { Miniflare, convertV4MiniflareOptions } = wranglerRequire('miniflare')

// Small synthetic inputs only: no request is sent by node:http, the files live
// in the Worker's per-request /tmp, and shared memory is never mutated concurrently.
const script = `import http from 'node:http';
import { readFileSync, writeFileSync } from 'node:fs';
export default { async fetch(request) {
  const path = new URL(request.url).pathname;
  if (path === '/http') {
    let rejected = 0;
    for (const hostname of ['fixed.invalid@unexpected.invalid', 'fixed.invalid/#ignored']) {
      let pending;
      try {
        pending = http.request({ hostname });
        pending.on('error', () => {});
      } catch (error) {
        if (error.code !== 'ERR_INVALID_ARG_VALUE') throw error;
        rejected++;
      } finally { pending?.destroy(); }
    }
    return Response.json({ rejected });
  }
  if (path === '/fs') {
    const literal = '/tmp/boundary%20fixture';
    const space = '/tmp/boundary fixture';
    writeFileSync(literal, 'literal');
    writeFileSync(space, 'space');
    return Response.json([readFileSync(literal, 'utf8'), readFileSync(space, 'utf8')]);
  }
  const memory = new WebAssembly.Memory({ shared: true, initial: 1, maximum: 1 });
  const shared = new Uint8Array(memory.buffer, 0, 12);
  const outcome = async (operation) => {
    try { await operation(); return 'accepted'; }
    catch (error) { return error.name; }
  };
  const key = await crypto.subtle.importKey('raw', new Uint8Array(16), 'AES-GCM', false, ['encrypt']);
  return Response.json({
    ordinary: (await crypto.subtle.digest('SHA-256', new Uint8Array(4))).byteLength,
    sharedDigest: await outcome(() => crypto.subtle.digest('SHA-256', shared)),
    sharedIv: await outcome(() => crypto.subtle.encrypt({ name: 'AES-GCM', iv: shared }, key, new Uint8Array(1))),
  });
} };`

test('native input boundaries preserve ordinary inputs and explicit compatibility modes', {
  timeout: 30_000,
}, async (t) => {
  for (const pedantic of [false, true]) {
    await t.test(pedantic ? 'pedantic WebCrypto mode' : 'default mode', async (t) => {
      const mf = new Miniflare(
        convertV4MiniflareOptions({
          modules: true,
          host: '127.0.0.1',
          compatibilityDate: '2026-11-01',
          compatibilityFlags: ['nodejs_compat', ...(pedantic ? ['pedantic_wpt'] : [])],
          script,
        }),
      )
      const get = async (path) => {
        const response = await mf.dispatchFetch(`http://localhost/${path}`, {
          signal: AbortSignal.timeout(3_000),
        })
        assert.equal(response.status, 200)
        return response.json()
      }
      try {
        await mf.ready
        await t.test('HTTP authority delimiters are rejected before dispatch', async () => {
          assert.deepEqual(await get('http'), { rejected: 2 })
        })
        await t.test('literal percent spelling and a space name are distinct files', async () => {
          assert.deepEqual(await get('fs'), ['literal', 'space'])
        })
        await t.test('WebCrypto checks shared data and algorithm members by mode', async () => {
          assert.deepEqual(await get('crypto'), {
            ordinary: 32,
            sharedDigest: pedantic ? 'TypeError' : 'accepted',
            sharedIv: pedantic ? 'TypeError' : 'accepted',
          })
        })
      } finally {
        await mf.dispose()
      }
    })
  }
})
