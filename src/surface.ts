import type { Square } from 'chess.js'
import type { Scene } from './scenes.ts'

export type Point = { x: number; y: number }
type Paint = string | CanvasGradient
export type Context = CanvasRenderingContext2D

// One projection for drawing, pointer targets, animation and keyboard focus.
// A point in tile space maps to a trapezoid on the 1000-unit wide canvas.
export class Projection {
  readonly overhead: boolean
  readonly height: number

  constructor(overhead: boolean, portrait = false) {
    this.overhead = overhead
    this.height = overhead ? 1000 : portrait ? 910 : 740
  }

  at(col: number, row: number) {
    const depth = row / 8
    const taper = this.overhead ? 0 : this.height === 910 ? 0.15 : 0.245
    const scale = (1 - taper) / (1 - taper * depth)
    return {
      x: 500 + (col - 4) * 113 * scale,
      y: this.overhead ? 48 + row * 113 : 91 + (this.height - 159) * depth * scale,
      width: 113 * scale,
    }
  }

  center(sq: Square) {
    return this.at(sq.charCodeAt(0) - 96.5, 8.5 - Number(sq[1]))
  }

  // Keep the base on its own tile while leaving room above it for the
  // crown. A shallower camera needs more separation at the home ranks.
  anchor(sq: Square) {
    const rank = 8 - Number(sq[1])
    const offset = this.overhead
      ? 0.76
      : this.height === 910
        ? [0.48, 0.64, 0.64, 0.64, 0.64, 0.64, 0.59, 0.76][rank]
        : [0.39, 0.58, 0.55, 0.55, 0.55, 0.52, 0.43, 0.75][rank]
    return this.at(sq.charCodeAt(0) - 96.5, rank + offset)
  }

  tile(col: number, row: number, size = 1, pad = 0) {
    return [
      this.at(col + pad, row + pad),
      this.at(col + size - pad, row + pad),
      this.at(col + size - pad, row + size - pad),
      this.at(col + pad, row + size - pad),
    ]
  }

  square(sq: Square, pad = 0) {
    return this.tile(sq.charCodeAt(0) - 97, 8 - Number(sq[1]), 1, pad)
  }
}

export function path(ctx: Context, points: Point[]) {
  ctx.beginPath()
  for (const { x, y } of points) ctx.lineTo(x, y)
  ctx.closePath()
}

function fill(ctx: Context, points: Point[], paint: Paint) {
  path(ctx, points)
  ctx.fillStyle = paint
  ctx.fill()
}

function stroke(ctx: Context, points: Point[], paint: Paint, width: number) {
  path(ctx, points)
  ctx.lineWidth = width
  ctx.strokeStyle = paint
  ctx.stroke()
}

function gradient(ctx: Context, a: Point, b: Point, ...colors: string[]) {
  const g = ctx.createLinearGradient(a.x, a.y, b.x, b.y)
  colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c))
  return g
}

export function glow(ctx: Context, x: number, y: number, w: number, h: number, color: string) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(w, h)
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1)
  g.addColorStop(0, color)
  g.addColorStop(1, color.slice(0, 7) + '00')
  ctx.fillStyle = g
  ctx.fillRect(-1, -1, 2, 2)
  ctx.restore()
}

function rail(ctx: Context, view: Projection, scene: Scene) {
  const [player, ai] = scene.colors
  const neon = !!scene.glow
  const rim = scene.trim ?? player
  const far = scene.trim ?? ai
  const [a, b, c, d] = view.tile(0, 0, 8, -0.343)
  const thickness = view.overhead ? 6 : 27
  const down = (p: Point, depth: number) => ({ x: p.x, y: p.y + depth })
  const main = scene.id === 'space' ? '#572916' : '#060913'
  const metal = gradient(ctx, a, d, far, main, rim + 'af', main, rim)
  const line = gradient(ctx, a, d, far, neon ? '#838cff' : rim, rim)
  // Cut and polished front edge with a narrow inset light strip.
  ctx.lineJoin = 'round'
  const base = [
    a,
    b,
    c,
    down(c, thickness - 6),
    { x: c.x - 8, y: c.y + thickness },
    { x: d.x + 8, y: d.y + thickness },
    down(d, thickness - 6),
    d,
  ]
  fill(ctx, base, gradient(ctx, d, down(d, thickness), main, '#060b17', main, main, '#02040c'))
  stroke(ctx, base, rim + 'a4', 1.6)
  if (!view.overhead) {
    const edge = gradient(ctx, d, c, rim, main, rim + 'bc', main, rim + 'a0', main, rim)
    fill(ctx, [d, c, down(c, 5), down(d, 5)], edge)
    ctx.save()
    ctx.shadowColor = rim
    ctx.shadowBlur = neon ? 14 : 0
    ctx.fillStyle = neon ? rim : edge
    ctx.fillRect(d.x + 1, d.y + 12, c.x - d.x - 2, neon ? 3.2 : 2)
    ctx.fillStyle = '#ffffffa6'
    if (neon) ctx.fillRect(d.x + 2, d.y + 13, c.x - d.x - 4, 1)
    ctx.restore()
    ctx.fillStyle = edge
    ctx.fillRect(d.x + 8, d.y + 22, c.x - d.x - 16, 1.5)
  }
  fill(ctx, [a, b, c, d], main)
  stroke(ctx, [a, b, c, d], metal, 4)
  for (const [pad, width, paint] of [
    [-0.321, 1.6, line],
    [-0.293, 0.95, metal],
    [-0.067, 1.2, line],
    [-0.035, 2.5, metal],
  ] as const) {
    stroke(ctx, view.tile(0, 0, 8, pad), paint, width)
  }

  if (neon) {
    ctx.save()
    ctx.shadowColor = rim
    ctx.shadowBlur = 12
    stroke(ctx, view.tile(0, 0, 8, -0.315), line, 3.6)
    stroke(ctx, view.tile(0, 0, 8, -0.315), '#ffffffb0', 0.9)
    ctx.restore()
  }

  // Small diamond inlays on the four miter joints.
  for (const i of [-0.18, 8.18]) {
    for (const j of [-0.18, 8.18]) {
      const { x, y } = view.at(i, j)
      const dx = (i === j ? 1 : -1) * 15
      const dy = view.overhead ? 15 : 9
      stroke(
        ctx,
        [
          { x: x - dx, y: y - dy },
          { x: x + dx, y: y + dy },
        ],
        line,
        1,
      )
      fill(
        ctx,
        [
          { x: x - 6, y },
          { x, y: y - 4 },
          { x: x + 6, y },
          { x, y: y + 4 },
        ],
        line,
      )
    }
  }
}

export function surface(
  ctx: Context,
  view: Projection,
  scene: Scene,
  coordinates: boolean,
  textures: HTMLImageElement[],
  background: HTMLImageElement,
) {
  const [player, ai] = scene.colors
  ctx.clearRect(0, 0, 1000, view.height)
  rail(ctx, view, scene)
  const board = view.tile(0, 0, 8)
  const [a, , c, d] = board
  const line = gradient(ctx, a, d, ai + 'ab', '#9eb4df63', player + 'b0')
  ctx.save()
  path(ctx, board)
  ctx.clip()
  ctx.fillStyle = '#030714'
  ctx.fillRect(0, 0, 1000, view.height)
  for (let rank = 0; rank < 8; rank++) {
    for (let file = 0; file < 8; file++) {
      const index = (file + rank) % 2
      const tile = view.tile(file, rank)
      const [tl, tr, br, bl] = tile
      ctx.save()
      fill(ctx, tile, scene.tiles[index])
      ctx.clip()
      const texture = textures[index]
      if (texture) {
        ctx.globalAlpha = scene.grain ?? 0.35
        ctx.globalCompositeOperation = ['space', 'ice'].includes(scene.id) ? 'overlay' : 'source-over'
        const u = texture.width / 5
        ctx.drawImage(
          texture,
          ((file * 3 + rank) % 5) * u,
          ((rank * 3 + file * 2) % 5) * u,
          u,
          u,
          bl.x - 10,
          tl.y - 1,
          Math.max(tr.x - tl.x, br.x - bl.x) + 20,
          br.y - tl.y + 2,
        )
        ctx.globalAlpha = 1
        ctx.globalCompositeOperation = 'source-over'
      }
      fill(ctx, tile, gradient(ctx, tl, br, '#ffffff14', '#09122a00', '#00031628'))
      // The two thin edge highlights keep neighboring dark squares distinct.
      stroke(ctx, tile, '#000516b0', 2)
      ctx.beginPath()
      ctx.moveTo(bl.x, bl.y)
      ctx.lineTo(tl.x, tl.y)
      ctx.lineTo(tr.x, tr.y)
      ctx.lineWidth = 2.8
      ctx.strokeStyle = scene.glow ? line : '#ffffff73'
      ctx.stroke()
      ctx.restore()
    }
  }
  if (scene.id !== 'glow' && scene.id !== 'space') {
    ctx.save()
    ctx.translate(0, c.y)
    ctx.scale(1, -1)
    ctx.globalCompositeOperation = 'screen'
    ctx.globalAlpha = scene.glow ? 0.16 : 0.09
    ctx.drawImage(background, 0, 0, 1000, c.y - a.y)
    ctx.restore()
  }
  if (scene.glow) {
    ctx.globalCompositeOperation = 'screen'
    fill(ctx, board, gradient(ctx, a, d, ai + '73', ai + '08', '#00000000', player + '08', player + '56'))
    glow(ctx, 500, a.y, 550, 116, ai + '40')
    glow(ctx, 500, c.y, 550, 155, player + '32')
    if (scene.id === 'city') {
      glow(ctx, d.x, view.height * 0.48, 370, 450, '#00bbff44')
      glow(ctx, c.x, view.height * 0.45, 370, 450, '#ff2ba344')
    }
  }
  ctx.restore()
  stroke(ctx, board, scene.trim ?? line, 1.8)

  if (coordinates) {
    ctx.textBaseline = 'middle'
    ctx.textAlign = 'center'
    const [near, far] = scene.trim ? [scene.trim, scene.trim] : [player, ai]
    for (let i = 0; i < 8; i++) {
      const { x, y, width } = view.at(-0.18, i + 0.5)
      ctx.font =
        '600 ' +
        Math.max(view.height > 850 ? 20 : 15, width * 0.16) +
        'px "Space Grotesk Variable", sans-serif'
      ctx.fillStyle = i < 3 ? far : i > 4 ? near : '#dce5ff'
      ctx.fillText(String(8 - i), x, y)
      const file = view.at(i + 0.5, 8.18)
      ctx.font = '600 ' + (view.height > 850 ? 20 : 17) + 'px "Space Grotesk Variable", sans-serif'
      ctx.fillStyle = near
      ctx.fillText('ABCDEFGH'[i], file.x, file.y + 1)
    }
  }
}
