import type { Color, Move, Piece, PieceSymbol, Square } from 'chess.js'
import type { Match } from './game.ts'
import { imageUrl, pieceIndex, type Scene } from './scenes.ts'
import { glow, path, type Point, type Context, type Projection } from './surface.ts'

async function load(url: string) {
  const img = new Image()
  img.src = url
  await img.decode()
  return img
}

function sprites(sheet: HTMLImageElement, color: string, lit: boolean) {
  const w = sheet.width / 6,
    h = sheet.height
  return Array.from({ length: 6 }, (_, i) => {
    // Precompute bloom and a reflection that fades with distance from the base.
    const piece = document.createElement('canvas')
    piece.width = w
    piece.height = h
    const ctx = piece.getContext('2d')!
    ctx.shadowColor = lit ? color + 'e8' : '#030313d0'
    ctx.shadowBlur = lit ? 14 : 4
    ctx.drawImage(sheet, w * i, 0, w, h, 0, 0, w, h)
    ctx.shadowColor = '#01021ccc'
    ctx.shadowBlur = 4
    ctx.filter = lit ? 'contrast(1.23) brightness(1.07)' : 'contrast(1.12)'
    ctx.drawImage(sheet, w * i, 0, w, h, 0, 0, w, h)
    const reflection = document.createElement('canvas')
    reflection.width = w
    reflection.height = h
    const mirror = reflection.getContext('2d')!
    mirror.translate(0, h)
    mirror.scale(1, -1)
    mirror.filter = 'blur(3px)'
    mirror.drawImage(piece, 0, 0)
    mirror.globalCompositeOperation = 'destination-in'
    const fade = mirror.createLinearGradient(0, h * 0.93, 0, h * 0.18)
    fade.addColorStop(0, '#ffffffcc')
    fade.addColorStop(0.5, '#ffffff45')
    fade.addColorStop(1, '#ffffff00')
    mirror.fillStyle = fade
    mirror.fillRect(0, 0, w, h)
    return { piece, reflection }
  })
}

export async function loadArt(scene: Scene) {
  const [background, sheets, textures] = await Promise.all([
    load(imageUrl('scenes', scene.id)),
    Promise.all(scene.pieces.map((id) => load(imageUrl('pieces', id)))),
    Promise.all((scene.textures ?? []).map((id) => load(imageUrl('materials', id)))),
  ])
  const sets = {
    w: sprites(sheets[0], scene.colors[0], !!scene.glow),
    b: sprites(sheets[1], scene.colors[1], !!scene.glow),
  }
  return { scene, background, sets, textures }
}

export type Art = Awaited<ReturnType<typeof loadArt>>
type Figure = Piece & Point & { width: number; lift: number }
export type Marks = {
  selected?: Square
  hover?: Square
  hint?: Move
  targets: Move[]
  drag?: Point
  motion?: { move: Move; progress: number }
}

function marker(ctx: Context, view: Projection, square: Square, color: string, alpha: string) {
  path(ctx, view.square(square, 0.023))
  ctx.fillStyle = color + alpha
  ctx.fill()
  ctx.save()
  ctx.shadowColor = color
  ctx.shadowBlur = 9
  ctx.strokeStyle = color
  ctx.lineWidth = 2.8
  ctx.stroke()
  ctx.restore()
}

function marks(ctx: Context, match: Match, view: Projection, art: Art, state: Marks) {
  const [own, other] = art.scene.colors
  const previous = match.last
  if (previous) {
    for (const sq of [previous.from, previous.to]) {
      path(ctx, view.square(sq))
      ctx.fillStyle = (previous.color === 'w' ? own : other) + (sq === previous.to ? '62' : '44')
      ctx.fill()
    }
  }
  const { selected, targets, hover, hint } = state
  if (hover) marker(ctx, view, hover, '#ffffff', '28')
  if (hint) {
    marker(ctx, view, hint.from, '#ffdb66', '55')
    marker(ctx, view, hint.to, '#ffdb66', '66')
  }
  if (!selected) return
  marker(ctx, view, selected, own, '70')
  if (match.options.targets) {
    for (const move of targets) {
      const { x, y, width } = view.center(move.to)
      if (move.captured) {
        marker(ctx, view, move.to, '#ff665c', '5c')
      } else {
        glow(ctx, x, y, width * 0.3, width * 0.24, own + 'a4')
        ctx.beginPath()
        ctx.ellipse(x, y, width * 0.115, width * (view.overhead ? 0.115 : 0.085), 0, 0, Math.PI * 2)
        ctx.fillStyle = own
        ctx.fill()
        ctx.strokeStyle = '#ffffffbc'
        ctx.lineWidth = 1.7
        ctx.stroke()
      }
    }
  }
}

function arrow(ctx: Context, view: Projection, move: Move) {
  const a = view.center(move.from),
    b = view.center(move.to)
  ctx.save()
  ctx.translate(a.x, a.y)
  ctx.rotate(Math.atan2(b.y - a.y, b.x - a.x))
  const end = Math.hypot(b.x - a.x, b.y - a.y)
  ctx.shadowColor = '#201006'
  ctx.shadowBlur = 6
  ctx.fillStyle = '#ffdd64ef'
  ctx.beginPath()
  ctx.moveTo(0, -5)
  ctx.lineTo(end - 21, -5)
  ctx.lineTo(end - 21, -15)
  ctx.lineTo(end, 0)
  ctx.lineTo(end - 21, 15)
  ctx.lineTo(end - 21, 5)
  ctx.lineTo(0, 5)
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

function figure(view: Projection, piece: Piece & { square: Square }, state: Marks): Figure {
  const { square, type, color } = piece
  const target = view.anchor(square)
  if (state.motion && square === state.motion.move.to) {
    const { move, progress } = state.motion
    const at = view.anchor(move.from)
    const t = progress * progress * (3 - 2 * progress)
    return {
      type,
      color,
      x: at.x + (target.x - at.x) * t,
      y: at.y + (target.y - at.y) * t,
      width: at.width + (target.width - at.width) * t,
      lift: Math.sin(Math.PI * t) * 22,
    }
  }
  if (state.selected === square) {
    return { type, color, ...target, ...state.drag, lift: state.drag ? 27 : 9 }
  }
  return { type, color, ...target, lift: 0 }
}

function size(type: PieceSymbol, overhead: boolean) {
  if (overhead) return type === 'p' ? 0.74 : 0.565
  return type === 'k' ? 0.68 : type === 'q' ? 0.71 : type === 'p' ? 0.76 : 0.73
}

function colorOf(art: Art, side: Color) {
  return art.scene.colors[side === 'w' ? 0 : 1]
}

export function drawPieces(ctx: Context, view: Projection, match: Match, art: Art, state: Marks) {
  ctx.clearRect(0, 0, 1000, view.height)
  marks(ctx, match, view, art, state)
  const pieces: Figure[] = []
  const inCheck = match.chess.isCheck()
  for (const row of match.chess.board()) {
    for (const p of row) {
      if (!p) continue
      if (inCheck && p.type === 'k' && p.color === match.chess.turn()) {
        marker(ctx, view, p.square, '#ff3934', 'a0')
      }
      pieces.push(figure(view, p, state))
    }
  }

  ctx.save()
  path(ctx, view.tile(0, 0, 8))
  ctx.clip()
  for (const { x, y, width: w, type, color, lift } of pieces) {
    const hue = colorOf(art, color)
    const r = w * (type === 'p' ? 0.32 : 0.39)
    const lit = art.scene.glow
    const { reflection } = art.sets[color][pieceIndex[type]]
    ctx.save()
    ctx.translate(x, y)
    if (type === 'n' && x > 500) ctx.scale(-1, 1)
    ctx.globalAlpha = view.overhead ? 0.17 : lit ? 0.82 : 0.42
    const h = w * size(type, view.overhead) * 1.52
    ctx.drawImage(reflection, -w / 2, lift - 0.08 * h, w, h)
    ctx.restore()
    glow(ctx, x, y + 3, r * 1.6, r * 0.63, '#010211fa')
    if (lit) {
      ctx.save()
      ctx.globalCompositeOperation = 'screen'
      glow(ctx, x, y + w * 0.04, r * 1.8, r * 1.05, hue + '96')
      glow(ctx, x, y + w * 0.078, r * 1.26, r * 0.42, hue + 'ec')
      ctx.restore()
    } else {
      glow(ctx, x, y + w * 0.035, r * 1.28, r * 0.55, '#000011ee')
    }
  }
  ctx.restore()

  pieces.sort((a, b) => a.y - b.y || a.x - b.x)
  if (state.drag) pieces.sort((a, b) => a.lift - b.lift)
  for (const { x, y, width: w, type, color, lift } of pieces) {
    const { piece } = art.sets[color][pieceIndex[type]]
    const h = w * size(type, view.overhead)
    ctx.save()
    ctx.translate(x, y - lift)
    if (type === 'n' && x > 500) ctx.scale(-1, 1)
    ctx.drawImage(piece, -w * 0.5, -h * 1.6, w, h * 1.9)
    ctx.restore()
  }
  if (state.hint) arrow(ctx, view, state.hint)
}
