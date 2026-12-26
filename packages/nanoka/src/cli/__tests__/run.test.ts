import { chmod, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { delimiter, join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { runDrizzleKitGenerate, runWranglerApply } from '../run.js'

describe.skipIf(process.platform === 'win32')('CLI subprocess environment', () => {
  let directory: string
  let resultPath: string

  beforeEach(async () => {
    directory = await mkdtemp(join(tmpdir(), 'nanoka-run-'))
    resultPath = join(directory, 'result.json')
    const runner = join(directory, 'pnpm')
    await writeFile(
      runner,
      `#!/usr/bin/env node
require('node:fs').writeFileSync(process.env.NANOKA_RUN_RESULT, JSON.stringify({
  args: process.argv.slice(2),
  cache: process.env.TSX_DISABLE_CACHE,
  marker: process.env.NANOKA_RUN_MARKER,
  cwd: process.cwd(),
}))
`,
    )
    await chmod(runner, 0o700)
    vi.stubEnv('PATH', `${directory}${delimiter}${process.env.PATH ?? ''}`)
    vi.stubEnv('NANOKA_RUN_RESULT', resultPath)
    vi.stubEnv('NANOKA_RUN_MARKER', 'inherited')
    vi.stubEnv('TSX_DISABLE_CACHE', '')
  })

  afterEach(async () => {
    vi.unstubAllEnvs()
    await rm(directory, { recursive: true, force: true })
  })

  it('disables disk caching before Drizzle Kit starts and preserves its inputs', async () => {
    await runDrizzleKitGenerate({
      pm: 'pnpm',
      cwd: directory,
      configPath: 'config with spaces.ts',
    })
    expect(JSON.parse(await readFile(resultPath, 'utf8'))).toEqual({
      args: ['exec', 'drizzle-kit', 'generate', '--config', 'config with spaces.ts'],
      cache: '1',
      marker: 'inherited',
      cwd: directory,
    })
    expect(process.env.TSX_DISABLE_CACHE).toBe('')
  })

  it('keeps the caller environment for the separate local Wrangler command', async () => {
    await runWranglerApply({ pm: 'pnpm', cwd: directory, db: 'test_db', remote: false })
    expect(JSON.parse(await readFile(resultPath, 'utf8'))).toEqual({
      args: ['exec', 'wrangler', 'd1', 'migrations', 'apply', 'test_db', '--local'],
      cache: '',
      marker: 'inherited',
      cwd: directory,
    })
  })
})
