import { BackSide, Mesh, SphereGeometry, ShaderMaterial } from 'three'
import { common, disposeObjects, flag, type Key } from './shared.ts'
import { metropolis } from './city.ts'
import { Blocks } from './architecture.ts'
import { mountains, shards } from './terrain.ts'
import { system, clouds } from './heavens.ts'
import { particles } from './effects.ts'
import { atrium, sanctuary, citadel } from './palaces.ts'
import skyShader from './shaders/sky.frag?raw'

function build(key: Key) {
  const blocks = new Blocks(key)
  let animate: ((t: number) => void) | undefined
  switch (key.s.id) {
    case 'alps':
      mountains(blocks, key)
      break
    case 'ice':
      mountains(blocks, key)
      shards(blocks, key)
      break
    case 'noir':
      shards(blocks, key)
      animate = sanctuary(blocks, key)
      break
    case 'glow':
      animate = sanctuary(blocks, key)
      break
    case 'marble':
      atrium(blocks, key)
      break
    case 'royal':
      citadel(blocks, key)
      break
    case 'sky':
      clouds(blocks, key)
      break
    case 'space':
      animate = system(blocks, key)
      break
  }
  return { scene: blocks.finish(), animate, dispose: () => {} }
}
export function environment(key: Key) {
  const { s, u } = key
  const set = s.id === 'city' ? metropolis(key) : build(key)
  const scene = set.scene
  const dome = new Mesh(
    new SphereGeometry(380, 48, 24),
    new ShaderMaterial({
      side: BackSide,
      depthWrite: false,
      uniforms: u,
      defines: flag(s),
      vertexShader: `varying vec3 vRay;
    void main(){vRay=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}`,
      fragmentShader: common + skyShader,
    }),
  )
  dome.frustumCulled = false
  dome.renderOrder = 20
  scene.add(dome)
  particles(scene, key)
  return {
    scene,
    animate: set.animate,
    dispose() {
      set.dispose()
      disposeObjects(scene)
    },
  }
}
