# Chess

Play White against a computer opponent in nine environments. The game, engine, artwork and fonts run in your browser. No account or API key is required.

## Play

**[Play Chess in your browser](https://mecca-research.github.io/Chess/)** · [GitHub Pages deployment status](https://github.com/Mecca-Research/Chess/actions/workflows/pages/pages-build-deployment)

[![Launch Chess in Cyberpunk City with cyan and pink glass pieces](docs/chess.webp)](https://mecca-research.github.io/Chess/)

- Click or tap a piece and its destination, drag a piece, or use the arrow keys and Enter. Escape clears a selection.
- Choose an environment from the thumbnails or the arrows beneath the board. Choose **Computer** to change the level from 1 to 10. Both controls preserve your position and move history. Changing level during a search restarts only that search.
- **Undo** returns to your previous turn. **Hint** draws a suggested move. **Moves** shows the score sheet and lets you download a PGN.
- **Reset** always asks “Are you sure?” Choose **Cancel** to keep playing or **Reset game** to start over with your current settings.
- **Settings** controls board angle, coordinates, legal move markers, animations and sound.

One game and its preferences are saved to local storage in the current browser. Reloading restores the full sequence of moves, including a pending computer turn. Clearing site data removes the save.

## Environments

| Environment | Board and pieces |
| --- | --- |
| Cyberpunk City | Reflective neon grid with cyan and pink glass |
| Crystal Marble | Polished black and white marble with amber and sapphire crystal |
| Neon Void | Dark board with luminous edges and emerald and red pieces |
| Frozen Kingdom | Fractured ice with frosted glacier and cobalt pieces |
| Mountain Pass | Stone board with porcelain and slate pieces |
| Celestial Sky | Sunset clouds with ivory and cobalt pieces |
| Crystal Noir | Monochrome mirror board with clear and onyx crystal |
| Regal Fantasy | Gold-trimmed marble with gold and amethyst pieces |
| Cosmic Walnut | Wood grain with ivory and ebony pieces beneath a ringed planet |

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open the address printed by Vite. To test the production build, run `npm run build` followed by `npm run preview`. The contents of `dist/` can be served by a static HTTP server that supports WebAssembly.

## Publish to GitHub Pages

GitHub Pages serves the root of the `gh-pages` branch. To publish a new version, run these commands from an up-to-date checkout of `main` with push access to the repository.

```sh
npm ci
npm test
npm run build
npx gh-pages@6.3.0 --dist dist --nojekyll
```

## Verify

```sh
npm test
npx playwright install chromium
npm run test:browser
```

Set `CHROMIUM_PATH` to use an existing Chromium executable instead of installing Playwright’s copy. The browser suite builds the game and serves it on loopback port 4173.

## How it works

- [chess.js](https://github.com/jhlywa/chess.js) validates moves, handles special moves and detects game endings. The game treats threefold repetition and the fifty-move threshold as automatic draws.
- [Stockfish.js](https://github.com/nmrugg/stockfish.js) runs in a dedicated worker. Each level sets skill, depth and time limits. The first four levels sometimes make a random legal move. Level names are descriptive and have no assigned Elo ratings. If the worker fails to load, the game displays a notice and switches to a simple legal-move fallback.
- The two canvas layers share one perspective projection with 64 keyboard-accessible squares. The game composites pre-rendered 3D pieces, reflections and lighting over the board. The background art and portraits were generated for this project.
- The original Blender models and studio lighting are defined in [tools/render_pieces.py](tools/render_pieces.py). The finished sheets are checked in, so Blender is optional. With Blender 4.3, run `blender --background --python tools/render_pieces.py -- cyan pink` to regenerate two finishes. Omit the finish names to regenerate all 16.

## Licenses

Project code uses the [Apache License 2.0](LICENSE). The separate Stockfish worker is distributed under GPLv3. Vite copies the unmodified lite single-threaded edition and its license from the pinned npm package and assembles `NOTICE.txt` with third-party notices. [Corresponding Stockfish.js source and build instructions](https://github.com/nmrugg/stockfish.js/tree/93c994592dcf3b4b21052ab925e9b534df9c0918).
