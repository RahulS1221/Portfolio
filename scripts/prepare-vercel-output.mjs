import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'

const cwd = process.cwd()
const dist = join(cwd, 'dist')

console.log('vercel prepare cwd:', cwd)
console.log('vercel prepare dist exists:', existsSync(dist))
console.log('vercel prepare cwd entries:', readdirSync(cwd).join(', '))

if (!existsSync(dist)) {
  throw new Error(`Vite did not create ${dist}`)
}

const snapshot = join(tmpdir(), 'portfolio-dist')
rmSync(snapshot, { recursive: true, force: true })
cpSync(dist, snapshot, { recursive: true })

const nested = join(dist, 'dist')
mkdirSync(nested, { recursive: true })
cpSync(snapshot, nested, { recursive: true })

function publish(directory) {
  const output = join(directory, '.vercel', 'output')
  const staticDir = join(output, 'static')
  mkdirSync(staticDir, { recursive: true })
  cpSync(snapshot, staticDir, { recursive: true })
  writeFileSync(join(output, 'config.json'), JSON.stringify({ version: 3 }))

  const dest = join(directory, 'dist')
  if (resolve(dest) !== resolve(dist)) {
    mkdirSync(dest, { recursive: true })
    cpSync(snapshot, dest, { recursive: true })
  }
  console.log('vercel prepare wrote output in:', directory)
}

for (const directory of [cwd, dirname(cwd), dirname(dirname(cwd))]) {
  try {
    publish(directory)
  } catch (error) {
    console.log('vercel prepare skipped:', directory, error instanceof Error ? error.message : error)
  }
}
