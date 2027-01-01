import { test } from 'node:test'
import assert from 'node:assert/strict'
import { SQUARES } from 'chess.js'
import { Match } from '../src/game.ts'
import { scenes } from '../src/scenes.ts'
import { styles } from '../src/webgl/palettes.ts'
import { View, center } from '../src/webgl/view.ts'
import { resolution } from '../src/webgl/quality.ts'

// The camera math only needs the rectangles, without a browser or a GPU.
function rect(x: number, y: number, width: number, height: number) {
  return {
    x,
    y,
    left: x,
    top: y,
    width,
    height,
    right: x + width,
    bottom: y + height,
    toJSON: () => ({ x, y, width, height }),
  }
}
test('perspective, portrait and overhead preserve all 64 targets and their reflections', () => {
  for (const [w, h, x, y, board, height] of [
    [1440, 900, 270, 90, 900, 740],
    [390, 844, 6, 200, 378, 910],
    [1180, 840, 320, 90, 660, 1000],
  ]) {
    const view = new View()
    view.height = height
    view.bounds = rect(0, 0, w, h)
    view.rect = rect(x, y, board, (board * height) / 1000)
    view.update()
    for (const square of SQUARES) {
      const world = center(square)
      const point = view.project(world.clone())
      assert.ok(view.point(point).distanceTo(world) < 1e-7)
      const [a, b, c, d] = view.square(square)
      assert.ok(point.x > a.x && point.x < b.x && point.y > a.y && point.y < c.y)
      assert.ok(a.y === b.y && c.y === d.y && d.x >= 0 && c.x <= 1000)
      const normal = world.clone().project(view.camera)
      const reflected = world.clone().project(view.mirror)
      assert.ok(Math.abs(normal.x - reflected.x) < 1e-7)
      assert.ok(Math.abs(normal.y + reflected.y) < 1e-7)
    }
  }
})
test('quality levels respect renderbuffer and pixel budgets', () => {
  for (const mobile of [false, true]) {
    for (const software of [false, true]) {
      const caps = { mobile, software, limit: 4096 }
      const tiers = [0, 1, 2].map((n) => resolution(5120, 2880, 2, n, caps))
      for (const { x, y, scenery, reflection } of tiers) {
        assert.ok(x * y <= 8294400 && x <= 4096 && y <= 4096)
        assert.ok(scenery <= 1 && reflection <= 1)
      }
      assert.ok(tiers[0].x <= tiers[1].x && tiers[1].x <= tiers[2].x)
    }
  }
})
test('every world has a render style, and quality changes persist with the position', () => {
  for (const { id } of scenes) assert.equal(styles[id]?.id, id)
  const game = new Match()
  game.play('e4')
  game.options.quality = 2
  assert.equal(Match.restore(game.serialize()).options.quality, 2)
  const saved = JSON.parse(game.serialize())
  saved.options.quality = 42
  const restored = Match.restore(JSON.stringify(saved))
  assert.equal(restored.options.quality, 1)
  assert.equal(restored.chess.fen(), game.chess.fen())
})
