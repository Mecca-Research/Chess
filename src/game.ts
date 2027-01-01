import { Chess, type Move } from 'chess.js'
import { scenes } from './scenes.ts'

export const storageKey = 'chess.match.v1'

export const defaults = {
  scene: 'city',
  level: 5,
  quality: 1,
  sound: true,
  coordinates: true,
  targets: true,
  motion: true,
  overhead: false,
}

export class Match {
  readonly chess = new Chess()
  readonly moves: Move[] = []
  readonly options = { ...defaults }

  get last() {
    return this.moves.at(-1)
  }

  play(action: string) {
    const move = this.chess.move(action)
    this.moves.push(move)
    return move
  }

  takeBack() {
    // Return to the last position where the human could choose a move.
    // During the computer's search there is only one half-move to undo.
    do {
      this.chess.undo()
      this.moves.pop()
    } while (this.chess.turn() === 'b')
  }

  restart() {
    this.chess.reset()
    this.moves.length = 0
  }

  get outcome() {
    const board = this.chess
    if (board.isCheckmate()) {
      return { title: board.turn() === 'b' ? 'You win' : 'Computer wins', reason: 'Checkmate' }
    }
    if (board.isStalemate()) return { title: 'Draw', reason: 'Stalemate' }
    if (board.isInsufficientMaterial()) return { title: 'Draw', reason: 'Insufficient material' }
    if (board.isThreefoldRepetition()) return { title: 'Draw', reason: 'Threefold repetition' }
    if (board.isDrawByFiftyMoves()) return { title: 'Draw', reason: 'Fifty-move rule' }
    return null
  }

  serialize() {
    return JSON.stringify({ options: this.options, moves: this.moves.map((m) => m.lan) })
  }

  static restore(saved: string | null) {
    const match = new Match()
    if (!saved) return match
    try {
      const { moves, options } = JSON.parse(saved)
      if (scenes.some((s) => s.id === options.scene)) match.options.scene = options.scene
      if ([0, 1, 2].includes(options.quality)) match.options.quality = options.quality
      if (Number.isInteger(options.level) && options.level >= 1 && options.level <= 10) {
        match.options.level = options.level
      }
      for (const name of ['sound', 'coordinates', 'motion', 'targets', 'overhead'] as const) {
        if (typeof options[name] === 'boolean') match.options[name] = options[name]
      }
      // Replaying the full game preserves repetition, castling and undo after a reload.
      for (const move of moves) match.play(move)
    } catch {
      match.restart()
    }
    return match
  }
}
