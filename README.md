# Chess

Play White against Stockfish in nine 3D worlds. The game runs in your browser. No account or API key is required.

## Play

**[Play Chess in your browser](https://mecca-research.github.io/Chess/)** · [GitHub Pages deployment status](https://github.com/Mecca-Research/Chess/actions/workflows/pages/pages-build-deployment)

[![Launch Chess in Cyberpunk City with cyan and pink glass pieces](docs/chess.webp)](https://mecca-research.github.io/Chess/)

- Click or tap a piece and its destination, drag a piece, or use the arrow keys and Enter. Escape clears a selection.
- Choose an environment from the thumbnails or the arrows beneath the board. Choose **Computer** to change the level from 1 to 10. Both controls preserve your position and move history. Changing level during a search restarts only that search.
- **Undo** returns to your previous turn. **Hint** draws a suggested move. **Moves** shows the score sheet and lets you download a PGN.
- **Reset** always asks “Are you sure?” Choose **Cancel** to keep playing or **Reset game** to start over with your current settings.
- **3D view** opens an orbit camera. Choose **King**, **Table**, or **Rank**, then drag to orbit and scroll or pinch to zoom. You can also use the arrow keys and **+** or **−**. The arrows at the top change worlds. **Back to game** or **Esc** restores the play camera and your selection.
- **Settings** controls board angle, coordinates, legal move markers, animation, sound, and WebGL render quality. Try **Ultra** for close-ups or **Performance** on a slower device. The resolution beside the control is the actual render size.

One game and its preferences are saved to local storage in the current browser. Reloading restores the full sequence of moves, including a pending computer turn. Clearing site data removes the save.

## Environments

[![Nine views of the same opening position in the WebGL renderer](docs/worlds.webp)](https://mecca-research.github.io/Chess/)

The gallery follows the table from left to right, one row at a time.

| Environment | Board and pieces |
| --- | --- |
| Cyberpunk City | Cyan and pink glass on a rooftop above neon towers and elevated trains |
| Crystal Marble | Amber and sapphire crystal on polished marble in a chandelier hall |
| Neon Void | Emerald and red pieces on a dark board surrounded by luminous rings |
| Frozen Kingdom | Frosted and cobalt pieces above fractured ice, crystal spires, and snow |
| Mountain Pass | Porcelain and slate on stone above a lake and alpine forest |
| Celestial Sky | Ivory and cobalt above banks of sunlit clouds |
| Crystal Noir | Clear and onyx crystal on a mirrored board among monochrome shards |
| Regal Fantasy | Gold and amethyst on gilt marble above a castle with flying banners |
| Cosmic Walnut | Ivory and dark wood on a walnut board among ringed planets |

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

Set `CHROMIUM_PATH` to use an existing Chromium executable instead of installing Playwright’s copy. The browser suite builds the game and serves it on loopback port 4173. It exercises the WebGL and fallback paths. Headless software WebGL may take several minutes to run the suite. To check all nine WebGL worlds and the Stockfish download on the public GitHub Pages build, run the following in an isolated Playwright session.

```sh
CHESS_PAGES=1 npx playwright test -g "switch all environments"
```

## How it works

- [chess.js](https://github.com/jhlywa/chess.js) validates moves, handles special moves and detects game endings. The game treats threefold repetition and the fifty-move threshold as automatic draws.
- [Stockfish.js](https://github.com/nmrugg/stockfish.js) runs in a dedicated worker. Each level sets skill, depth and time limits. The first four levels sometimes make a random legal move. Level names are descriptive and have no assigned Elo ratings. If the worker fails to load, the game displays a notice and switches to a simple legal-move fallback.
- [Three.js](https://threejs.org/) renders the environment, the 64 beveled tiles, and the Blender meshes in a shared coordinate system. Projected DOM buttons keep the squares keyboard-accessible. The play camera and orbit camera read the same game state.
- A mirrored camera draws the pieces and scenery into the board. A local cube map supplies the moving highlights on glass and metal. The glass shader approximates refracted rays hitting the board or leaving through the environment. The renderer projects piece silhouettes onto the tiles and softens them according to height. These are rasterized WebGL 2 effects. They do not require hardware ray tracing.
- The renderer uses half-float targets where available, with a standard color fallback. It reuses the environment probe across moves, renders distant scenery separately, and applies bloom, depth of field, and tone mapping in a final pass. See [the renderer](src/webgl/render.ts) and [shaders](src/webgl/shaders/).
- On recognized software renderers, the camera updates after a drag, the board draws on demand, and selections use lightweight overlays. Continuous animation is disabled there. The game honors reduced motion. Browsers without WebGL 2 or with a lost context can continue the match using the original canvas artwork.

### Render budgets

The limits below are pixel counts for the main target, before the device's maximum texture and renderbuffer dimensions are applied. The percentages are per-axis resolution relative to the main target. [The sizing function](src/webgl/quality.ts) also accounts for device pixel ratio.

| Mode | Desktop ceiling | Touch ceiling | Scenery | Reflections |
| --- | ---: | ---: | ---: | ---: |
| Performance | 1.05 MP | 1.05 MP | 50% | 44% |
| Auto | 6.4 MP | 2.45 MP | 80% desktop, 62% touch | 82% desktop, 65% touch |
| Ultra | 8.29 MP | 4 MP | 100% | 100% |

Auto limits recognized software WebGL to 1.65 MP with 56% scenery and 49% reflections. Ultra targets at least double CSS pixel density within its budget. For meaningful comparisons, keep the viewport, position, world, and camera preset fixed, wait for shader compilation to finish, and record the render resolution alongside frame times.

### Rebuild the meshes

The compact mesh set is checked in. To regenerate it with Blender 4.3, run the following from the repository root. The export uses vertex colors to distinguish each piece's body, trim, lights, and recessed details.

```sh
blender --background --python-exit-code 1 --python tools/render_pieces.py -- glb
mv public/models/neon.glb unpacked.glb
npx --yes gltfpack@1.3.0 -i unpacked.glb -o public/models/neon.glb -kn -cc -vp 14 -vn 12 -si 0.65
```

Only `neon.glb` is distributed. To regenerate fallback piece sheets, run `blender --background --python tools/render_pieces.py -- cyan pink` or omit the finish names to regenerate all 16.

## Licenses

Project code uses the [Apache License 2.0](LICENSE). Three.js and the [meshoptimizer decoder](licenses/meshoptimizer.txt) use the MIT license. The separate Stockfish worker is distributed under GPLv3. Vite copies the unmodified lite single-threaded edition and its license from the pinned npm package and assembles `NOTICE.txt` with third-party notices. [Corresponding Stockfish.js source and build instructions](https://github.com/nmrugg/stockfish.js/tree/93c994592dcf3b4b21052ab925e9b534df9c0918).
