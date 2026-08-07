import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'

const isTest = process.env.VITEST === 'true'
const localWranglerConfig = process.env.LOCAL_WRANGLER_CONFIG

const config = defineConfig({
  build: { rolldownOptions: { external: [/^cloudflare:/] } },
  resolve: { tsconfigPaths: true },
  plugins: [
    !isTest && devtools(),
    !isTest &&
      nitro({
        commands: { preview: 'node scripts/cloudflare-pages-preview.mjs' },
        cloudflare: {
          deployConfig: false,
          ...(localWranglerConfig
            ? { dev: { configPath: localWranglerConfig } }
            : {}),
        },
        preset: 'cloudflare_pages',
        rollupConfig: { external: [/^@sentry\//, /^cloudflare:/] },
      }),
    tailwindcss(),
    !isTest &&
      tanstackStart({
        prerender: {
          enabled: true,
          autoStaticPathsDiscovery: false,
          crawlLinks: false,
        },
        pages: ['/', '/hr', '/ro'].map((path) => ({
          path,
          prerender: { enabled: true },
        })),
      }),
    viteReact(),
  ].filter(Boolean),
})

export default config
