import {
  BufferAttribute,
  BufferGeometry,
  DataTexture,
  LinearFilter,
  LinearMipmapLinearFilter,
  RepeatWrapping,
  RGBAFormat,
  UnsignedByteType,
  type WebGLRenderer,
  type Object3D,
  type Mesh,
  Material,
  InstancedMesh,
} from 'three'
import type { Style, Palette } from './palettes.ts'
import common from './shaders/common.glsl?raw'
export { common }

export function random(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

export function noiseMap() {
  const rng = random(76)
  const texture = new DataTexture(
    Uint8Array.from({ length: 256 * 256 * 4 }, () => rng() * 256),
    256,
    256,
    RGBAFormat,
    UnsignedByteType,
  )
  texture.magFilter = LinearFilter
  texture.minFilter = LinearMipmapLinearFilter
  texture.wrapS = texture.wrapT = RepeatWrapping
  texture.generateMipmaps = true
  texture.needsUpdate = true
  return texture
}

export type Theme = Palette & { uNoise: { value: DataTexture } }
export type Key = { s: Style; u: Theme }
export const flag = (s: Style) => ({ [s.id.toUpperCase()]: 1 })
export function attribute(data: number[], size = 3) {
  return new BufferAttribute(new Float32Array(data), size)
}
export function disposeObjects(...roots: Object3D[]) {
  const resources = new Set<BufferGeometry | Material>()
  for (const scene of roots)
    scene.traverse((o) => {
      const m = o as Mesh
      if (m instanceof InstancedMesh) m.dispose()
      if (m.geometry) resources.add(m.geometry)
      if (m.material) for (const mat of [m.material].flat()) resources.add(mat)
    })
  resources.forEach((item) => item.dispose())
}
export function hardware(renderer: WebGLRenderer) {
  const gl = renderer.getContext()
  const debug = gl.getExtension('WEBGL_debug_renderer_info')
  const device = debug ? String(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL)) : ''
  return {
    software: /swiftshader|llvmpipe|software|lavapipe/i.test(device),
    hdr: !!gl.getExtension('EXT_color_buffer_float'),
    mobile: matchMedia('(pointer: coarse)').matches,
  }
}
