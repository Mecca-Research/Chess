import {
  CubeCamera,
  DepthTexture,
  HalfFloatType,
  LinearMipmapLinearFilter,
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  TextureLoader,
  MirroredRepeatWrapping,
  type Texture,
  ShaderMaterial,
  UnsignedByteType,
  Vector2,
  WebGLCubeRenderTarget,
  WebGLRenderer,
  WebGLRenderTarget,
} from 'three'
import { imageUrl, type Scene as Setting } from '../scenes.ts'
import type { Square } from 'chess.js'
import type { Match } from '../game.ts'
import type { Marks } from '../pieces.ts'
import { styles, palette } from './palettes.ts'
import { hardware, noiseMap } from './shared.ts'
import { loadModels, army } from './figures.ts'
import { environment } from './environment.ts'
import { shadows } from './shadows.ts'
import { deck } from './deck.ts'
import { View } from './view.ts'
import { orbit } from './orbit.ts'
import { resolution } from './quality.ts'
import lens from './shaders/lens.frag?raw'

export async function createRenderer(game: HTMLElement, match: Match, fail: () => void) {
  const canvas = document.createElement('canvas')
  canvas.id = 'viewport'
  canvas.ariaHidden = 'true'
  const gl = canvas.getContext('webgl2', {
    alpha: false,
    antialias: false,
    powerPreference: 'high-performance',
  })
  if (!gl) return
  const models = await loadModels()
  const renderer = new WebGLRenderer({ canvas, context: gl })
  const { software, hdr, mobile } = hardware(renderer)
  const limit = Math.min(renderer.capabilities.maxTextureSize, gl.getParameter(gl.MAX_RENDERBUFFER_SIZE))
  const view = new View()
  const maps = new Map<string, Texture>()
  const loader = new TextureLoader()
  async function prepare(scene: Setting) {
    for (const name of new Set(scene.textures)) {
      if (maps.has(name)) continue
      const tex = await loader.loadAsync(imageUrl('materials', name))
      tex.wrapS = tex.wrapT = MirroredRepeatWrapping
      tex.anisotropy = 4
      if (disposed || maps.has(name)) tex.dispose()
      else maps.set(name, tex)
    }
  }
  const size = new Vector2()
  const noise = noiseMap()
  const shadow = shadows(renderer, software ? 384 : mobile ? 768 : 1024)
  const lightCamera = new OrthographicCamera(-6, 6, 6, -6, 0.1, 32)
  lightCamera.position.set(0, 14, 0.01)
  lightCamera.lookAt(0, 0, 0)
  let casters = ''
  const options = {
    type: hdr ? HalfFloatType : UnsignedByteType,
    minFilter: LinearMipmapLinearFilter,
    generateMipmaps: true,
  }
  const probe = new WebGLCubeRenderTarget(software ? 128 : mobile ? 256 : 512, options)
  const cube = new CubeCamera(0.1, 500, probe)
  cube.position.y = 0.89
  const main = new WebGLRenderTarget(1, 1, { ...options, depthTexture: new DepthTexture(1, 1) })
  const mirror = new WebGLRenderTarget(1, 1, options)
  const distant = new WebGLRenderTarget(1, 1, options)
  renderer.setClearColor(0, 0)
  const screen = new Scene(),
    screenCamera = new OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const uniforms = {
    uWorld: { value: distant.texture },
    uMap: { value: main.texture },
    uDepth: { value: main.depthTexture },
    uSize: { value: size },
    uNoir: { value: 0 },
    uBloom: { value: 0 },
    uFocus: { value: 0 },
    uAperture: { value: 0 },
    uFar: { value: view.camera.far },
    uNear: { value: view.camera.near },
  }
  const quad = new Mesh(
    new PlaneGeometry(2, 2),
    new ShaderMaterial({
      uniforms,
      vertexShader: `varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader: lens,
      depthTest: false,
      depthWrite: false,
    }),
  )
  screen.add(quad)
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let world: ReturnType<typeof environment>
  let board: ReturnType<typeof deck>
  let pieces: ReturnType<typeof army>
  let time = { value: 0 }
  let current = ''
  let marks: Marks = { targets: [] }
  let frame = 0,
    previous = 0,
    disposed = false,
    dirty = true
  let broken = false
  let worldDirty = true
  let lastPosition = ''
  let lastCamera = ''
  let lastReflection = -1
  let lastScenery = -1
  let idleTimer = 0
  renderer.debug.onShaderError = (context, program, vs, fs) => {
    console.error(
      context.getProgramInfoLog(program),
      context.getShaderInfoLog(vs),
      context.getShaderInfoLog(fs),
    )
    broken = true
  }
  function release() {
    world?.dispose()
    board?.dispose()
    pieces?.dispose()
  }
  function switchWorld() {
    if (current === match.options.scene) return
    release()
    casters = ''
    current = match.options.scene
    worldDirty = true
    const s = styles[current],
      u = { ...palette(s), uNoise: { value: noise } }
    time = u.uTime
    world = environment({ s, u })
    board = deck({ s, u }, probe.texture, mirror.texture, size, maps, shadow.texture)
    pieces = army({ s, u }, models, probe.texture)
    uniforms.uNoir.value = Number(s.id === 'noir')
    uniforms.uBloom.value = s.bloom
    // Capture static radiance once for this world, not once per piece.
    renderer.autoClear = true
    cube.update(renderer, world.scene)
    renderer.autoClear = false
  }
  function layout(host: HTMLElement, height: number) {
    view.layout(host, height)
    const { width: w, height: h } = view.bounds
    const { x, y, scenery, reflection } = resolution(w, h, devicePixelRatio, match.options.quality, {
      software,
      mobile,
      limit,
    })
    if (size.x !== x || size.y !== y) {
      size.set(x, y)
      renderer.setSize(x, y, false)
      main.setSize(x, y)
    }
    distant.setSize(Math.ceil(x * scenery), Math.ceil(y * scenery))
    mirror.setSize(Math.ceil(x * reflection), Math.ceil(y * reflection))
    const projection = [
      match.options.scene,
      match.options.quality,
      x,
      y,
      ...view.camera.projectionMatrix.elements,
      ...view.camera.matrixWorld.elements,
    ].join(',')
    if (lastCamera !== projection) worldDirty = true
    lastCamera = projection
    switchWorld()
  }
  function draw() {
    const positionChanged = dirty
    if (dirty) {
      const state: Marks = software ? { hint: marks.hint, targets: [] } : marks
      pieces.pose(match, state, view)
      const pose = [
        match.chess.fen(),
        view.explore,
        state.selected,
        state.motion?.progress,
        state.drag?.x,
        state.drag?.y,
        current,
      ].join('/')
      if (casters !== pose) {
        shadow.cast(pieces.scene, lightCamera)
        board.field(pieces.pool)
        casters = pose
      }
      board.paint(match, state, view.explore)
      dirty = false
    }
    uniforms.uAperture.value = view.explore ? 9 : 2.45
    uniforms.uFocus.value = view.explore ? view.range : view.camera.position.length()
    world.animate?.(time.value)
    // Scenery is seen through the lens at a softer focus. Reuse it during
    // input and give animated environments a separate refresh budget.
    if (worldDirty || time.value - lastScenery >= 1 / 24) {
      renderer.setRenderTarget(distant)
      renderer.clear()
      renderer.render(world.scene, view.camera)
      lastScenery = time.value
    }
    if (worldDirty || positionChanged || time.value - lastReflection >= 1 / 15) {
      renderer.setRenderTarget(mirror)
      renderer.clear()
      mirror.texture.generateMipmaps = false
      renderer.render(world.scene, view.mirror)
      mirror.texture.generateMipmaps = true
      renderer.render(pieces.scene, view.mirror)
      lastReflection = time.value
      renderer.setRenderTarget(main)
      renderer.clear()
      main.texture.generateMipmaps = false
      renderer.render(board.scene, view.camera)
      main.texture.generateMipmaps = true
      renderer.render(pieces.scene, view.camera)
    }
    worldDirty = false
    renderer.setRenderTarget(null)
    renderer.render(screen, screenCamera)
    if (broken) throw Error('WebGL shader compilation failed')
    if (canvas.dataset.rendered !== current) canvas.dataset.rendered = current
  }
  function animate(now: number) {
    frame = 0
    if (disposed || !world) return
    const ambient = !software && !reduced.matches && match.options.motion && !document.hidden
    if (dirty || (ambient && now - previous >= 31)) {
      if (ambient) time.value += Math.min(0.12, (now - previous) / 1000)
      previous = now
      try {
        draw()
      } catch (error) {
        console.warn(error)
        fail()
        return
      }
    }
    if (ambient) schedule()
  }
  function schedule() {
    if (!frame && !disposed) frame = requestAnimationFrame(animate)
  }
  function refresh(state = marks) {
    marks = state
    if (software) {
      // CPU WebGL can take longer than a move animation to complete one
      // frame. Keep the DOM feedback live and submit only changed poses.
      const pose = [
        match.chess.fen(),
        current,
        match.options.coordinates,
        state.hint?.lan,
        view.explore,
      ].join('/')
      if (!worldDirty && lastPosition === pose) return
      lastPosition = pose
    }
    dirty = true
    schedule()
  }
  function hit(square: Square, e: MouseEvent) {
    const { bounds } = view
    view.ray.setFromCamera(
      new Vector2(
        (2 * (e.clientX - bounds.left)) / bounds.width - 1,
        1 - (2 * (e.clientY - bounds.top)) / bounds.height,
      ),
      view.camera,
    )

    const target = view.ray.intersectObjects(
      pieces.pool.filter((o) => o.visible),
      false,
    )[0]?.object.userData.square as Square | undefined
    if (!target || target === square) return square
    return match.chess.get(target)?.color === 'w' || marks.targets.some((m) => m.to === target)
      ? target
      : square
  }
  const update = () => {
    view.update()
    worldDirty = true
    if (!software || !view.explore) refresh()
    else {
      window.clearTimeout(idleTimer)
      idleTimer = window.setTimeout(() => refresh(), 60)
    }
  }
  const disableOrbit = orbit(canvas, view, update, match, software)
  const visible = () => {
    worldDirty = true
    refresh()
  }
  document.addEventListener('visibilitychange', visible)
  reduced.addEventListener('change', visible)
  canvas.addEventListener('webglcontextlost', fail, { once: true })
  game.prepend(canvas)
  return {
    software,
    prepare,
    layout,
    view,
    refresh,
    hit,
    dispose() {
      disposed = true
      window.clearTimeout(idleTimer)
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', visible)
      reduced.removeEventListener('change', visible)
      disableOrbit()
      canvas.remove()
      release()
      quad.geometry.dispose()
      quad.material.dispose()
      Object.values(models).forEach((m) => m.dispose())
      shadow.dispose()
      maps.forEach((t) => t.dispose())
      main.dispose()
      mirror.dispose()
      distant.dispose()
      probe.dispose()
      noise.dispose()
      renderer.dispose()
    },
  }
}
export type Engine = NonNullable<Awaited<ReturnType<typeof createRenderer>>>
