import type { Move } from 'chess.js'
import type { Match } from './game.ts'

// Skill limits alone still play very well against a beginner. The first
// few levels sometimes play a random legal move instead of searching.
export const levels = [
  { name: 'Rookie', skill: 0, depth: 1, time: 90, random: 0.85 },
  { name: 'Beginner', skill: 0, depth: 2, time: 120, random: 0.55 },
  { name: 'Casual', skill: 0, depth: 3, time: 160, random: 0.3 },
  { name: 'Developing', skill: 1, depth: 5, time: 200, random: 0.12 },
  { name: 'Intermediate', skill: 3, depth: 7, time: 300, random: 0 },
  { name: 'Skilled', skill: 5, depth: 9, time: 450, random: 0 },
  { name: 'Advanced', skill: 8, depth: 11, time: 650, random: 0 },
  { name: 'Expert', skill: 12, depth: 14, time: 950, random: 0 },
  { name: 'Master', skill: 16, depth: 18, time: 1400, random: 0 },
  { name: 'Grandmaster', skill: 20, depth: 25, time: 2400, random: 0 },
]

const value = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 }
function fallback(moves: Move[]) {
  const score = (m: Move) =>
    (m.san.endsWith('#') ? 100 : 0) +
    (m.captured ? value[m.captured] : 0) +
    (m.promotion ? value[m.promotion] : 0) +
    (m.san.endsWith('+') ? 0.5 : 0) +
    Math.random()
  return moves.map((move) => ({ move, score: score(move) })).sort((a, b) => b.score - a.score)[0].move
}

export class Opponent {
  private worker?: Worker
  private delay?: number
  private watchdog?: number
  private busy = false

  cancel() {
    window.clearTimeout(this.delay)
    window.clearTimeout(this.watchdog)
    // Stockfish can still report a bestmove after "stop". Discard the
    // worker during an active search so it cannot answer a newer request.
    if (this.busy) {
      this.worker?.terminate()
      this.worker = undefined
      this.busy = false
    }
  }

  search(match: Match, hint: boolean, done: (move: Move, offline: boolean) => void) {
    this.cancel()
    const fen = match.chess.fen()
    const legal = match.chess.moves({ verbose: true })
    if (!legal.length) return
    const started = performance.now()
    const level = hint ? { skill: 20, depth: 14, time: 850, random: 0 } : levels[match.options.level - 1]

    const finish = (move: Move, offline = false) => {
      window.clearTimeout(this.watchdog)
      this.busy = false
      const minimum = hint ? 200 : 650
      this.delay = window.setTimeout(
        () => {
          if (match.chess.fen() === fen) done(move, offline)
        },
        Math.max(0, minimum - (performance.now() - started)),
      )
    }
    if (Math.random() < level.random) {
      finish(legal[Math.floor(Math.random() * legal.length)])
      return
    }

    this.busy = true
    const fail = () => {
      this.cancel()
      finish(fallback(legal), true)
    }
    try {
      const worker = (this.worker ??= new Worker('./engine/stockfish.js'))
      const send = (cmd: string) => worker.postMessage(cmd)
      this.watchdog = window.setTimeout(fail, 15000)
      worker.onerror = () => {
        if (this.worker === worker && this.busy) fail()
      }
      worker.onmessage = ({ data }: MessageEvent<string>) => {
        if (this.worker !== worker || !this.busy) return
        if (data === 'uciok') {
          send('ucinewgame')
          send(`setoption name Skill Level value ${level.skill}`)
          send('isready')
        } else if (data === 'readyok') {
          send('position startpos moves ' + match.moves.map((m) => m.lan).join(' '))
          send(`go depth ${level.depth} movetime ${level.time}`)
        } else if (data.startsWith('bestmove ')) {
          const move = legal.find((m) => m.lan === data.split(' ')[1])
          if (move) finish(move)
          else fail()
        }
      }
      send('uci')
    } catch {
      fail()
    }
  }
}
