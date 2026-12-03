// Accessibility gate: axe-core scans of the generated static site (.output/public), served by
// scripts/serve-static.mjs. Run with `pnpm test:a11y` (generates first) or `pnpm test:a11y:run` on an existing build.
import { resolve } from 'node:path'
import { defineConfig, devices } from '@playwright/test'

const root = resolve(import.meta.dirname, '../..')
const port = Number(process.env.A11Y_PORT ?? 4173)
const baseURL = `http://127.0.0.1:${port}`

export default defineConfig({
  testDir: '.',
  testMatch: '*.spec.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: process.env.CI ? [['list'], ['github']] : 'list',
  outputDir: resolve(root, 'node_modules/.cache/a11y/results'),
  use: {
    baseURL,
    trace: 'retain-on-failure',
    // Motion is play-once and only enabled under no-preference, so reduced motion renders every element in its
    // final state: no mid-animation opacity for the contrast rule to trip on.
    reducedMotion: 'reduce'
  },
  // Light only: the site has no dark mode (ui.colorMode: false).
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } }
  ],
  webServer: {
    command: `node scripts/serve-static.mjs .output/public ${port}`,
    cwd: root,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 30_000
  }
})
