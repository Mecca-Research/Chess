import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { defineConfig } from 'vite'

// Keep the worker and its same-named WebAssembly module together in both
// dev and production. Only the single-threaded lite edition is distributed.
mkdirSync('public/engine', { recursive: true })
for (const extension of ['js', 'wasm']) {
  copyFileSync(
    `node_modules/stockfish/bin/stockfish-18-lite-single.${extension}`,
    `public/engine/stockfish.${extension}`,
  )
}
copyFileSync('node_modules/stockfish/Copying.txt', 'public/engine/Copying.txt')

const notices = [
  'Chess\n' + readFileSync('LICENSE', 'utf8'),
  'meshoptimizer 1.3\n' + readFileSync('licenses/meshoptimizer.txt', 'utf8'),
  'Stockfish.js 18.0.8, copyright 2026 Chess.com, LLC. Distributed unmodified as a separate UCI worker under GPLv3.\n' +
    'See engine/Copying.txt and the corresponding source and build instructions at\n' +
    'https://github.com/nmrugg/stockfish.js/tree/93c994592dcf3b4b21052ab925e9b534df9c0918',
]
for (const name of [
  'three',
  'chess.js',
  'lucide',
  '@fontsource-variable/orbitron',
  '@fontsource-variable/space-grotesk',
]) {
  notices.push(name + '\n' + readFileSync(`node_modules/${name}/LICENSE`, 'utf8'))
}
writeFileSync('public/NOTICE.txt', notices.join('\n\n'))

export default defineConfig({
  base: './',
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'three-core', test: /three\/build\/three\.core\.js$/ },
            { name: 'three-renderer', test: /three\/build\/three\.module\.js$/ },
          ],
        },
      },
    },
  },
})
