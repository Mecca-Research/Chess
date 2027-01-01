import test from 'node:test'
import assert from 'node:assert/strict'
import { SQUARES } from 'chess.js'
import { Match } from '../src/game.ts'
import { Projection } from '../src/surface.ts'
import { levels } from '../src/opponent.ts'
import { scenes } from '../src/scenes.ts'

function after(...moves: string[]) {
  const game = new Match()
  for (const move of moves) game.play(move)
  return game
}

test('all nine scenes and ten levels preserve play, reset keeps the settings', () => {
  assert.equal(new Set(scenes.map((s) => s.id)).size, 9)
  assert.equal(levels.length, 10)
  const match = after('e4', 'c5', 'Nf3', 'Nc6')
  const fen = match.chess.fen()
  for (const scene of scenes) {
    for (let i = 0; i < levels.length; i++) {
      Object.assign(match.options, { scene: scene.id, level: i + 1 })
      assert.equal(match.chess.fen(), fen)
      assert.equal(match.moves.length, 4)
    }
  }
  const saved = Match.restore(match.serialize())
  assert.deepEqual(saved.options, match.options)
  assert.equal(saved.chess.fen(), fen)
  assert.deepEqual(saved.chess.history(), match.chess.history())
  saved.restart()
  assert.equal(saved.chess.fen(), new Match().chess.fen())
  assert.equal(saved.moves.length, 0)
  assert.deepEqual(saved.options, match.options)
})

test('undo after a reply or during search always returns the turn to White', () => {
  const match = after('e4', 'e5', 'Nf3')
  match.takeBack()
  assert.deepEqual(match.chess.history(), ['e4', 'e5'])
  match.takeBack()
  match.takeBack()
  assert.equal(match.chess.turn(), 'w')
  assert.equal(match.moves.length, 0)
})

test('saving preserves castling, en passant, underpromotion and repetition', () => {
  const castle = after('e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6')
  assert.ok(Match.restore(castle.serialize()).play('e1g1').isKingsideCastle())
  const passant = after('e4', 'a5', 'e5', 'd5')
  const resumed = Match.restore(passant.serialize())
  assert.ok(resumed.play('e5d6').isEnPassant())
  assert.equal(resumed.chess.get('d5'), undefined)
  const promoted = after('a4', 'h5', 'a5', 'h4', 'a6', 'h3', 'axb7', 'hxg2', 'bxa8=N')
  assert.equal(Match.restore(promoted.serialize()).chess.get('a8')?.type, 'n')
  const loop = ['Nf3', 'Nf6', 'Ng1', 'Ng8']
  assert.equal(Match.restore(after(...loop, ...loop).serialize()).outcome?.reason, 'Threefold repetition')
})

test('illegal moves never enter the history and checkmate survives restore', () => {
  const match = after('f3', 'e5', 'g4')
  assert.throws(() => match.play('d8d4'))
  assert.equal(match.moves.length, 3)
  match.play('Qh4#')
  const mate = Match.restore(match.serialize())
  assert.equal(mate.outcome?.title, 'Computer wins')
  mate.takeBack()
  assert.equal(mate.outcome, null)
})

test('a corrupt browser save cannot leave half a game on screen', () => {
  for (const state of [
    '{bad JSON',
    JSON.stringify({ moves: ['e2e4', 'bad'], options: { level: 99, scene: 'missing' } }),
  ]) {
    const recovered = Match.restore(state)
    assert.equal(recovered.serialize(), new Match().serialize())
  }
})

test('every piece is anchored to the right tile in each projection', () => {
  for (const projection of [new Projection(false), new Projection(false, true), new Projection(true)]) {
    for (const sq of SQUARES) {
      const [a, b, c] = projection.square(sq)
      const { x, y } = projection.anchor(sq)
      assert.ok(x > a.x && x < b.x && y > a.y && y < c.y)
    }
  }
})
