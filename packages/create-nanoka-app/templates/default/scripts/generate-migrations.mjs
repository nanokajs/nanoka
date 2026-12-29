import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'

const require = createRequire(import.meta.url)
const cli = join(dirname(require.resolve('drizzle-kit')), 'bin.cjs')
// Drizzle Kit embeds an older tsx, independently of the external dependency.
process.env.TSX_DISABLE_CACHE = '1'
process.argv = [process.execPath, cli, 'generate', ...process.argv.slice(2)]
await import(pathToFileURL(cli).href)
