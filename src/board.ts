import { SQUARES, type Move, type Square } from 'chess.js'
import type { Match } from './game.ts'
import { drawPieces, type Art, type Marks } from './pieces.ts'
import type { Engine } from './webgl/render.ts'
import { pieceNames } from './scenes.ts'
import { Projection, surface, type Point } from './surface.ts'

function canvas(host: HTMLElement) {
  const el = document.createElement('canvas')
  el.ariaHidden = 'true'
  host.append(el)
  return el.getContext('2d')!
}

export class Board {
  private root: HTMLElement
  private match: Match
  private base: CanvasRenderingContext2D
  private foreground: CanvasRenderingContext2D
  private view = new Projection(false)
  private cells = new Map<Square, HTMLButtonElement>()
  private marks: Marks = { targets: [] }
  private portrait = matchMedia('(max-aspect-ratio: 3/4) and (max-width: 700px)')
  private frame = 0
  private focus: Square = 'e2'
  private origin?: { square: Square; at: Point; id: number }
  private art?: Art
  private engine?: Engine

  onMove: (choices: Move[]) => void = () => {}
  onSelect: () => void = () => {}

  constructor(host: HTMLElement, match: Match) {
    this.root = host
    this.match = match
    this.portrait.onchange = () => {
      this.repaint()
    }
    new ResizeObserver(() => {
      this.repaint()
    }).observe(host)
    window.addEventListener('resize', () => this.repaint())
    host.addEventListener('restore-view', () => this.repaint())
    this.base = canvas(host)
    this.foreground = canvas(host)
    for (const sq of SQUARES) {
      const cell = document.createElement('button')
      cell.type = 'button'
      cell.dataset.square = sq
      cell.tabIndex = sq === this.focus ? 0 : -1
      cell.onclick = (e) => this.choose(e.detail ? this.hit(sq, e) : sq)
      cell.onfocus = () => {
        this.cells.get(this.focus)!.tabIndex = -1
        this.focus = sq
        cell.tabIndex = 0
        if (cell.matches(':focus-visible')) this.highlight(sq)
      }
      cell.onblur = () => this.highlight()
      cell.onpointerenter = (e) => {
        if (e.pointerType === 'mouse' && !this.origin) this.highlight(sq)
      }
      cell.onpointerdown = (e) => {
        const from = this.hit(sq, e)
        if (this.playable(from) && e.button === 0 && e.isPrimary) {
          this.origin = { square: from, at: { x: e.clientX, y: e.clientY }, id: e.pointerId }
        }
      }
      host.append(cell)
      this.cells.set(sq, cell)
    }
    host.onkeydown = (e) => this.keydown(e)
    host.onpointerleave = () => this.highlight()
    host.onpointermove = (e) => this.drag(e)
    host.onpointerup = (e) => this.drop(e)
    host.onpointercancel = () => this.clear()
    window.addEventListener('pointerup', () => {
      this.origin = undefined
    })
    this.refresh()
  }

  private resolution() {
    // Limit upscaling on small screens so thin inlays survive downsampling.
    return Math.min(2400, Math.max(600, Math.round(this.root.clientWidth * devicePixelRatio * 1.7)))
  }

  paint3D(engine: Engine) {
    this.engine = engine
    this.root.classList.toggle('static', engine.software)
    this.art = undefined
    this.view = new Projection(this.match.options.overhead, this.portrait.matches)
    this.root.style.setProperty('--height', String(this.view.height))
    engine.layout(this.root, this.view.height)
    if (!engine.view.explore) this.placeCells(engine.view)
    this.draw()
  }

  repaint() {
    if (this.engine) this.paint3D(this.engine)
    else if (this.art) this.paint(this.art)
  }

  paint(art: Art) {
    this.engine = undefined
    this.root.classList.remove('static')
    this.art = art
    const { coordinates, overhead } = this.match.options
    this.view = new Projection(overhead, this.portrait.matches)
    this.root.style.setProperty('--height', String(this.view.height))
    const pixels = this.resolution()
    for (const ctx of [this.base, this.foreground]) {
      ctx.canvas.width = pixels
      ctx.canvas.height = Math.round((this.view.height * pixels) / 1000)
      ctx.scale(pixels / 1000, ctx.canvas.height / this.view.height)
    }
    surface(this.base, this.view, art.scene, coordinates, art.textures, art.background)
    this.placeCells(this.view)
    this.draw()
  }

  private placeCells(view: { square: (s: Square) => Point[] }) {
    this.cells.forEach((cell, sq) => {
      const points = view.square(sq)
      const top = points[0].y
      const bottom = points[2].y
      const xs = points.map((p) => p.x)
      const left = Math.min(...xs)
      const width = Math.max(...xs) - left
      Object.assign(cell.style, {
        left: left / 10 + '%',
        top: (top / this.view.height) * 100 + '%',
        width: width / 10 + '%',
        height: ((bottom - top) / this.view.height) * 100 + '%',
        clipPath:
          'polygon(' +
          points.map((p) => `${((p.x - left) / width) * 100}% ${p.y === top ? 0 : 100}%`).join(',') +
          ')',
      })
    })
  }

  refresh(move?: Move) {
    this.clear()
    this.cells.forEach((cell, sq) => {
      const piece = this.match.chess.get(sq)
      const name = piece ? (piece.color === 'w' ? 'White ' : 'Black ') + pieceNames[piece.type] : 'empty'
      cell.ariaLabel = sq + ', ' + name
      cell.classList.toggle('own', piece?.color === 'w')
    })
    this.root.classList.toggle('active', this.match.chess.turn() === 'w' && !this.match.outcome)
    if (
      !move ||
      this.engine?.software ||
      !this.match.options.motion ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    const start = performance.now()
    const step = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - start) / 235))
      if (progress < 1) {
        this.marks.motion = { move, progress }
        this.frame = requestAnimationFrame(step)
      } else this.marks.motion = undefined
      this.draw()
    }
    step(start)
  }

  clear() {
    this.origin = undefined
    cancelAnimationFrame(this.frame)
    this.marks = { targets: [] }
    this.cells.forEach((cell) => cell.classList.remove('target'))
    this.draw()
  }

  suggest(move?: Move) {
    this.clear()
    this.marks.hint = move
    this.draw()
  }

  private draw() {
    if (this.engine?.software) {
      this.root.classList.toggle('guides', this.match.options.targets)
      this.cells.forEach((cell, sq) => {
        cell.classList.toggle('picked', sq === this.marks.selected)
        cell.classList.toggle('over', sq === this.marks.hover)
      })
    }
    if (this.engine) this.engine.refresh(this.marks)
    if (this.art) drawPieces(this.foreground, this.view, this.match, this.art, this.marks)
  }

  private highlight(sq?: Square) {
    if (this.marks.hover !== sq) {
      this.marks.hover = sq
      this.draw()
    }
  }

  private playable(sq: Square) {
    return (
      this.match.chess.turn() === 'w' && this.match.chess.get(sq)?.color === 'w' && !this.match.outcome
    )
  }

  private select(square: Square) {
    this.onSelect()
    const targets = this.match.chess.moves({ square, verbose: true })
    this.marks = { selected: square, targets }
    this.cells.forEach((cell, sq) =>
      cell.classList.toggle(
        'target',
        targets.some((m) => m.to === sq),
      ),
    )
    this.draw()
  }

  private choose(sq: Square) {
    if (this.match.chess.turn() !== 'w' || this.match.outcome) return
    const moves = this.marks.targets.filter((m) => m.to === sq)
    if (moves.length) this.onMove(moves)
    else if (this.playable(sq) && this.marks.selected !== sq) this.select(sq)
    else {
      this.onSelect()
      this.clear()
    }
  }

  private keydown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      this.onSelect()
      this.clear()
      return
    }
    const offsets: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -8, ArrowDown: 8 }
    const step = offsets[e.key]
    if (!step) return
    e.preventDefault()
    const next = SQUARES[SQUARES.indexOf(this.focus) + step]
    if (next && (Math.abs(step) > 1 || next[1] === this.focus[1])) this.cells.get(next)?.focus()
  }

  // A tall piece can project into the lower part of the next square.
  // Accept clicks on its head without stealing a legal destination.
  private hit(square: Square, e: MouseEvent) {
    if (square[1] === '1' || this.marks.targets.some((m) => m.to === square)) return square
    if (this.engine) {
      const rect = this.cells.get(square)!.getBoundingClientRect()
      if (e.clientY < rect.top + rect.height * 0.56) return square
      return this.engine.hit(square, e)
    }
    const below = (square[0] + (Number(square[1]) - 1)) as Square
    const piece = this.match.chess.get(below)
    if (!piece || (piece.color === 'b' && !this.marks.targets.some((m) => m.to === below))) return square
    const rect = this.root.getBoundingClientRect()
    const px = ((e.clientX - rect.left) * 1000) / rect.width
    const py = ((e.clientY - rect.top) * this.view.height) / rect.height
    if (py <= this.view.center(square).y + 4) return square
    const { x, y, width } = this.view.anchor(below)
    const top = { p: 0.56, n: 0.82, b: 0.86, r: 0.73, q: 0.94, k: 0.99 }[piece.type]
    const radius = { p: 0.17, n: 0.31, b: 0.16, r: 0.3, q: 0.29, k: 0.19 }[piece.type]
    return py >= y - width * top && Math.abs(px - x) < width * radius ? below : square
  }

  private drag(e: PointerEvent) {
    const start = this.origin
    if (!start || start.id !== e.pointerId) {
      if (e.pointerType === 'mouse' && e.target instanceof HTMLButtonElement) {
        this.highlight(this.hit(e.target.dataset.square as Square, e))
      }
      return
    }
    if (!this.marks.drag) {
      if (Math.hypot(start.at.x - e.clientX, start.at.y - e.clientY) < 6) return
      this.root.setPointerCapture(e.pointerId)
      this.select(start.square)
    }
    const rect = this.root.getBoundingClientRect()
    this.marks.drag = {
      x: ((e.clientX - rect.left) * 1000) / rect.width,
      y: ((e.clientY - rect.top) * this.view.height) / rect.height,
    }
    this.marks.hover = this.underPointer(e)
    this.draw()
  }

  private underPointer(e: PointerEvent) {
    return document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>('[data-square]')?.dataset
      .square as Square | undefined
  }

  private drop(e: PointerEvent) {
    if (!this.marks.drag) return
    const to = this.underPointer(e)
    this.marks.drag = undefined
    this.marks.hover = undefined
    if (to && this.marks.targets.some((move) => move.to === to)) this.choose(to)
    else this.draw()
  }
}
