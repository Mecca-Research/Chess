import { defineConfig } from '@playwright/test'

const pages = process.env.CHESS_PAGES === '1'

export default defineConfig({
  testDir: './tests',
  // Software WebGL on headless CI can take several seconds to compile each world.
  timeout: 120_000,
  expect: { timeout: 20_000 },
  workers: 1,
  testMatch: /.*\.spec\.ts/,
  use: {
    baseURL: pages ? 'https://mecca-research.github.io/Chess/' : 'http://127.0.0.1:4173',
    viewport: { width: 960, height: 600 },
    launchOptions: { executablePath: process.env.CHROMIUM_PATH, args: ['--enable-unsafe-swiftshader'] },
  },
  webServer: pages
    ? undefined
    : {
        command: 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort --bypass-lock',
        url: 'http://127.0.0.1:4173',
      },
})
