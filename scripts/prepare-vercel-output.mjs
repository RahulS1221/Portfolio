import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const output = join(root, '.vercel', 'output')
const staticDir = join(output, 'static')

rmSync(output, { recursive: true, force: true })
mkdirSync(staticDir, { recursive: true })
cpSync(join(root, 'dist'), staticDir, { recursive: true })
writeFileSync(join(output, 'config.json'), JSON.stringify({ version: 3 }))
