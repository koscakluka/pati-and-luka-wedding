import { spawn } from 'node:child_process'

const args = process.argv.slice(2)
const hostIndex = args.indexOf('--host')

// Nitro uses Vite's flag name; Wrangler Pages exposes the same option as --ip.
if (hostIndex !== -1) {
  args[hostIndex] = '--ip'
}

const wrangler = spawn(
  'pnpm',
  [
    'exec',
    'wrangler',
    'pages',
    'dev',
    'dist',
    '--kv',
    'GIFT_REGISTRY',
    '--compatibility-date',
    '2026-08-06',
    '--compatibility-flag',
    'nodejs_compat',
    ...args,
  ],
  {
    stdio: 'inherit',
    shell: process.platform === 'win32',
  },
)

for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
  process.on(signal, () => wrangler.kill(signal))
}

wrangler.on('error', (error) => {
  console.error(error)
  process.exit(1)
})

wrangler.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal)
  } else {
    process.exit(code ?? 1)
  }
})
