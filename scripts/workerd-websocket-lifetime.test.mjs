import assert from 'node:assert/strict'
import { once } from 'node:events'
import { createRequire } from 'node:module'
import { connect } from 'node:net'
import { test } from 'node:test'

const coreRequire = createRequire(new URL('../packages/nanoka/package.json', import.meta.url))
const wranglerRequire = createRequire(coreRequire.resolve('wrangler/package.json'))
const miniflareRequire = createRequire(wranglerRequire.resolve('miniflare/package.json'))
const { Miniflare, Runtime, convertV4MiniflareOptions } = wranglerRequire('miniflare')
const WebSocket = miniflareRequire('ws')

// Exercise a real local HTTP upgrade and both client shutdown paths. The native
// CPU-limit/microtask ownership race has upstream C++ coverage; this bounded
// compatibility test does not reproduce that race or run an unbounded worker.
const script = `export default { fetch(request) {
  if (request.headers.get('Upgrade') === 'websocket') {
    const [client, server] = Object.values(new WebSocketPair());
    server.accept();
    server.addEventListener('message', event => server.send(event.data));
    server.addEventListener('close', () => server.close(1000, 'done'));
    return new Response(null, { status: 101, webSocket: client });
  }
  return new Response('healthy');
} };`

test('local WebSocket upgrade remains usable across client shutdowns', {
  timeout: 120_000,
}, async (t) => {
  const mf = new Miniflare(
    convertV4MiniflareOptions({
      modules: true,
      host: '127.0.0.1',
      compatibilityDate: '2025-04-01',
      compatibilityFlags: ['nodejs_compat'],
      script,
    }),
  )
  try {
    const httpUrl = await mf.ready
    const wsUrl = new URL(httpUrl)
    wsUrl.protocol = 'ws:'
    for (const shutdown of ['close handshake', 'client disconnect']) {
      await t.test(shutdown, async () => {
        const socket = new WebSocket(wsUrl)
        try {
          await once(socket, 'open', { signal: AbortSignal.timeout(10_000) })
          const message = once(socket, 'message', { signal: AbortSignal.timeout(10_000) })
          socket.send('synthetic message')
          const [data] = await message
          assert.equal(data.toString(), 'synthetic message')
          const closed = once(socket, 'close', { signal: AbortSignal.timeout(10_000) })
          if (shutdown === 'close handshake') socket.close(1000, 'done')
          else socket.terminate()
          const [code] = await closed
          assert.equal(code, shutdown === 'close handshake' ? 1000 : 1006)
          const response = await fetch(httpUrl, { signal: AbortSignal.timeout(10_000) })
          assert.equal(response.status, 200)
          assert.equal(await response.text(), 'healthy')
        } finally {
          socket.terminate()
        }
      })
    }
  } finally {
    await mf.dispose()
  }
})

test('a refused internal WebSocket upgrade closes its connection', {
  timeout: 30_000,
}, async () => {
  let address
  const updateConfig = Runtime.prototype.updateConfig
  Runtime.prototype.updateConfig = function (...args) {
    address = args[1].loopbackAddress
    return updateConfig.apply(this, args)
  }
  const mf = new Miniflare(
    convertV4MiniflareOptions({
      modules: true,
      cf: false,
      host: '127.0.0.1',
      compatibilityDate: '2025-04-01',
      script: "export default { fetch() { return new Response('healthy'); } };",
    }),
  )
  try {
    try {
      await mf.ready
    } finally {
      Runtime.prototype.updateConfig = updateConfig
    }
    const url = new URL(`http://${address}/core/dev-registry`)
    assert.ok(['127.0.0.1', '[::1]', 'localhost'].includes(url.hostname))
    // One ordinary, unauthenticated upgrade; wait for a graceful close.
    // No connection reset, credential extraction, or crash reproduction.
    const response = await new Promise((resolve, reject) => {
      let received = ''
      const socket = connect(Number(url.port), url.hostname, () => {
        socket.write(
          `GET ${url.pathname} HTTP/1.1\r\nHost: localhost\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Version: 13\r\nSec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==\r\n\r\n`,
        )
      })
      socket.setEncoding('utf8')
      socket.setTimeout(5_000, () => socket.destroy(new Error('Refused upgrade did not close')))
      socket.on('data', (chunk) => {
        received += chunk
        if (received.length > 4096) socket.destroy(new Error('Unexpected upgrade response size'))
      })
      socket.once('error', reject)
      socket.once('end', () => {
        socket.end()
        resolve(received)
      })
    })
    assert.match(response, /^HTTP\/1\.1 403 /)
    assert.match(response.toLowerCase(), /\r\nconnection: close\r\n/)
    assert.equal(await (await fetch(await mf.ready)).text(), 'healthy')
  } finally {
    Runtime.prototype.updateConfig = updateConfig
    await mf.dispose()
  }
})
