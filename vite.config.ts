import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'

const isTest = process.env.VITEST === 'true'

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    !isTest && devtools(),
    !isTest &&
      nitro({
        commands: { preview: 'node scripts/cloudflare-pages-preview.mjs' },
        preset: 'cloudflare_pages',
        rollupConfig: { external: [/^@sentry\//] },
      }),
    tailwindcss(),
    !isTest &&
      tanstackStart({
        prerender: { enabled: true },
        pages: ['/', '/hr', '/ro'].map((path) => ({
          path,
          prerender: { enabled: true },
        })),
      }),
    viteReact(),
  ].filter(Boolean),
})

export default config
