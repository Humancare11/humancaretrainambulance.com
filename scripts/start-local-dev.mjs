import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const xamppRoot = process.env.XAMPP_ROOT || 'C:\\xampp'
const phpExe = process.env.PHP_BIN || path.join(xamppRoot, 'php', 'php.exe')
const phpIni = path.join(xamppRoot, 'php', 'php.ini')
const viteCli = path.join(projectRoot, 'node_modules', 'vite', 'bin', 'vite.js')

if (!existsSync(phpExe)) {
  console.error(`XAMPP PHP was not found at ${phpExe}. Set PHP_BIN to your php.exe path.`)
  process.exit(1)
}

if (!existsSync(viteCli)) {
  console.error('Vite is not installed in this project. Restore the existing npm dependencies, then run npm run dev again.')
  process.exit(1)
}

const phpArgs = [
  ...(existsSync(phpIni) ? ['-c', phpIni] : []),
  '-S',
  'localhost:8082',
  'scripts/dev-router.php',
]

const children = []
let stopping = false

function stopChildren(exitCode = 0) {
  if (stopping) return
  stopping = true

  for (const child of children) {
    if (child.exitCode === null) child.kill()
  }

  setTimeout(() => process.exit(exitCode), 500).unref()
}

const php = spawn(phpExe, phpArgs, { cwd: projectRoot, stdio: 'inherit' })
children.push(php)
php.on('error', (error) => {
  console.error(`Could not start the local PHP API server: ${error.message}`)
  stopChildren(1)
})
php.on('exit', (code) => {
  if (!stopping) {
    console.error(`The local PHP API server stopped${code === null ? '' : ` (exit ${code})`}.`)
    stopChildren(code || 1)
  }
})

const vite = spawn(process.execPath, [viteCli], { cwd: projectRoot, stdio: 'inherit' })
children.push(vite)
vite.on('error', (error) => {
  console.error(`Could not start Vite: ${error.message}`)
  stopChildren(1)
})
vite.on('exit', (code) => {
  if (!stopping) stopChildren(code || 0)
})

process.on('SIGINT', () => stopChildren(0))
process.on('SIGTERM', () => stopChildren(0))

console.log('Local PHP API: http://localhost:8082')
console.log('Vite frontend: http://localhost:5173')
console.log('Keep this terminal open. Press Ctrl+C to stop both servers.')
