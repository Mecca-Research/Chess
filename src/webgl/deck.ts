import {
  CanvasTexture,
  CylinderGeometry,
  InstancedMesh,
  Matrix4,
  Mesh,
  Scene,
  ShaderMaterial,
  Vector2,
  type Texture,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { common, disposeObjects, flag, type Key } from './shared.ts'
import { center } from './view.ts'
import type { Square } from 'chess.js'
import type { Match } from '../game.ts'
import type { Marks } from '../pieces.ts'
import fragment from './shaders/deck.frag?raw'

function canvas(width: number, height = width) {
  const image = document.createElement('canvas')
  image.width = width
  image.height = height
  const ctx = image.getContext('2d')!
  const texture = new CanvasTexture(image)
  texture.anisotropy = 2
  return { ctx, texture }
}

export function deck(
  { s, u }: Key,
  env: Texture,
  mirror: Texture,
  size: Vector2,
  maps: Map<string, Texture>,
  shadowMap: Texture,
) {
  const scene = new Scene()
  const marks = canvas(1024),
    shadow = canvas(768),
    labels = canvas(2048, 128)
  const uniforms = {
    ...u,
    uEnv: { value: env },
    uMirror: { value: mirror },
    uField: { value: shadow.texture },
    uShadow: { value: shadowMap },
    uSize: { value: size },
    uStone: {
      value:
        maps.get(s.id === 'ice' ? 'frost' : s.id === 'space' ? 'walnut' : 'calacatta') ?? u.uNoise.value,
    },
    uVein: { value: maps.get('nero') ?? u.uNoise.value },
    uMetal: { value: s.metallic },
    uPolish: { value: s.mirror },
    uGrit: { value: s.grit },
  }
  function material(layer: number, paint = marks.texture) {
    return new ShaderMaterial({
      defines: flag(s),
      vertexShader: `varying vec3 vPos,vN; varying float vLayer; uniform float layer;
      void main(){
        vec4 p=vec4(position,1.);
        #ifdef USE_INSTANCING
          p=instanceMatrix*p;
        #endif
        vPos=(modelMatrix*p).xyz;
        vN=mat3(modelMatrix)*normal;
        vLayer=layer;
        gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
      }`,
      fragmentShader: common + fragment,
      uniforms: { ...uniforms, layer: { value: layer }, uPaint: { value: paint } },
    })
  }
  const tiles = new InstancedMesh(new RoundedBoxGeometry(0.996, 0.093, 0.996, 1, 0.015), material(0), 64)
  for (let i = 0; i < 64; i++)
    tiles.setMatrixAt(i, new Matrix4().makeTranslation((i % 8) - 3.5, -0.0465, Math.floor(i / 8) - 3.5))
  scene.add(tiles)
  for (const [width, height, y, layer] of [
    [8.76, 0.12, -0.079, 1],
    [8.68, 0.26, -0.235, 2],
    [8.8, 0.088, -0.37, 2],
  ]) {
    const slab = new Mesh(
      new RoundedBoxGeometry(width, height, width, 3, 0.046),
      material(layer, labels.texture),
    )
    slab.position.y = y
    scene.add(slab)
  }
  const platforms: Record<string, [number, number, number]> = {
    city: [6.48, 144, 0.56],
    glow: [6.48, 144, 0.56],
    marble: [6.22, 96, 0.73],
    royal: [6.37, 8, 0.58],
    ice: [6.44, 12, 1.32],
    alps: [6.17, 24, 0.91],
  }
  if (platforms[s.id]) {
    const [radius, sides, depth] = platforms[s.id]
    const base = new Mesh(new CylinderGeometry(radius, radius - 0.46, depth, sides), material(3))
    base.position.y = -0.414 - depth * 0.5
    scene.add(base)
  } else if (s.id === 'space') {
    const base = new Mesh(new RoundedBoxGeometry(9.46, 0.35, 9.46, 3, 0.11), material(3))
    base.position.y = -0.589
    scene.add(base)
  }
  let shown: boolean | undefined
  function lettering(coordinates: boolean) {
    if (shown === coordinates) return
    shown = coordinates
    const { ctx } = labels
    ctx.clearRect(0, 0, 2048, 128)
    if (shown) {
      ctx.textAlign = 'center'
      ctx.font = 'bold 45px sans-serif'
      ctx.fillStyle = 'white'
      for (let i = 0; i < 8; i++) {
        ctx.fillText('ABCDEFGH'[i], ((i + 0.9) * 2048) / 8.8, 48)
        ctx.save()
        ctx.translate(((i + 0.9) * 2048) / 8.8, 96)
        ctx.rotate(-Math.PI / 2)
        ctx.fillText(String(8 - i), 0, 16)
        ctx.restore()
      }
    }
    labels.texture.needsUpdate = true
  }
  // Project soft contact shadows and pools from the two sets in board space.
  function field(pool: Mesh[]) {
    const { ctx } = shadow
    ctx.setTransform(96, 0, 0, 96, 384, 384)
    ctx.clearRect(-4, -4, 8, 8)
    ctx.globalAlpha = 1
    ctx.fillStyle = 'black'
    ctx.fillRect(-4, -4, 8, 8)
    ctx.globalCompositeOperation = 'lighter'
    for (const object of pool) {
      if (!object.visible) continue
      const { x, y, z } = object.position
      const f = 1 / (1 + 4 * y)
      ctx.globalAlpha = f
      ctx.save()
      ctx.translate(x - 0.094, z + 0.17)
      ctx.rotate(0.49)
      ctx.scale(0.68, 1.3)
      const falloff = ctx.createRadialGradient(0, 0, 0.14, 0, 0, 0.64)
      falloff.addColorStop(0, '#ff0000a6')
      falloff.addColorStop(0.68, '#ff000048')
      falloff.addColorStop(1, '#ff000000')
      ctx.fillStyle = falloff
      ctx.fillRect(-0.65, -0.65, 1.3, 1.3)
      ctx.restore()
      const halo = ctx.createRadialGradient(x, z, 0.05, x, z, 0.96)
      const color = object.userData.side === 'w' ? '#00ff00' : '#0000ff'
      halo.addColorStop(0, color)
      halo.addColorStop(0.3, color + 'c5')
      halo.addColorStop(0.55, color + '58')
      halo.addColorStop(1, color + '00')
      ctx.fillStyle = halo
      ctx.fillRect(x - 1, z - 1, 2, 2)
      const ao = ctx.createRadialGradient(x, z, 0.13, x - 0.055, z + 0.072, 0.54)
      ao.addColorStop(0, '#f00')
      ao.addColorStop(0.32, '#ff0000f0')
      ao.addColorStop(0.63, '#ff00004c')
      ao.addColorStop(1, '#ff000000')
      ctx.fillStyle = ao
      ctx.fillRect(x - 0.7, z - 0.7, 1.4, 1.4)
    }
    shadow.texture.needsUpdate = true
  }
  function paint(match: Match, state: Marks, hide: boolean) {
    const { ctx } = marks
    ctx.setTransform(128, 0, 0, 128, 512, 512)
    ctx.clearRect(-4, -4, 8, 8)
    function spot(sq: Square, ink: string, alpha: string) {
      const { x, z } = center(sq)
      ctx.fillStyle = ink + alpha
      ctx.strokeStyle = ink
      ctx.lineWidth = 0.033
      ctx.fillRect(x - 0.49, z - 0.49, 0.98, 0.98)
      ctx.strokeRect(x - 0.462, z - 0.462, 0.924, 0.924)
    }
    if (!hide) {
      if (match.last) for (const sq of [match.last.from, match.last.to]) spot(sq, '#ffbc40', '42')
      if (state.hover) spot(state.hover, '#ffffff', '25')
      if (state.selected) spot(state.selected, s.lights[0], '74')
      if (match.options.targets)
        for (const m of state.targets) {
          const { x, z } = center(m.to)
          ctx.beginPath()
          ctx.arc(x, z, m.captured ? 0.405 : 0.121, 0, Math.PI * 2)
          ctx.fillStyle = ctx.strokeStyle = m.captured ? '#ff6249' : '#5efedd'
          ctx.lineWidth = 0.064
          if (m.captured) ctx.stroke()
          else {
            ctx.fill()
            ctx.strokeStyle = '#061532'
            ctx.lineWidth = 0.032
            ctx.stroke()
          }
        }
      if (match.chess.isCheck())
        spot(match.chess.findPiece({ type: 'k', color: match.chess.turn() })[0], '#ff241e', 'ad')
      if (state.hint) {
        const { from, to } = state.hint
        const a = center(from),
          b = center(to)
        spot(from, '#ffdc60', '47')
        spot(to, '#ffdc60', '47')
        ctx.save()
        ctx.translate(b.x, b.z)
        ctx.rotate(Math.atan2(b.z - a.z, b.x - a.x))
        ctx.fillStyle = '#ffdc60'
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.lineTo(-0.36, 0.24)
        ctx.lineTo(-0.36, -0.24)
        ctx.fill()
        ctx.fillRect(-a.distanceTo(b), -0.061, a.distanceTo(b) - 0.33, 0.122)
        ctx.restore()
      }
    }
    lettering(match.options.coordinates && !hide)
    marks.texture.needsUpdate = true
  }
  return {
    scene,
    field,
    paint,
    dispose() {
      disposeObjects(scene)
      for (const t of [marks, shadow, labels]) t.texture.dispose()
    },
  }
}
