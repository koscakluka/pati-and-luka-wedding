import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'

const githubPagesBase = '/pati-and-luka-wedding/'
const isTest = process.env.VITEST === 'true'

const config = defineConfig({
  base: process.env.GITHUB_ACTIONS === 'true' ? githubPagesBase : '/',
  resolve: { tsconfigPaths: true },
  plugins: [
    !isTest && devtools(),
    nitro({ rollupConfig: { external: [/^@sentry\//] } }),
    tailwindcss(),
    tanstackStart({
      prerender: { enabled: true },
      pages: ['/', '/en', '/hr', '/ro'].map((path) => ({
        path,
        prerender: { enabled: true },
      })),
    }),
    viteReact(),
  ].filter(Boolean),
})

export default config
