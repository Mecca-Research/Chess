import {
  Color,
  DoubleSide,
  FogExp2,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  ShaderMaterial,
  TorusGeometry,
  Vector3,
} from 'three'
import type { Blocks } from './architecture.ts'
import { common, random, type Key } from './shared.ts'

const gold = '#cd853a',
  stone = '#45405b'
function halo(blocks: Blocks, y: number, r: number, w: number, c: Color, angle = Math.PI / 2, z = 0) {
  const ring = new Mesh(new TorusGeometry(r, w, 10, 156), new MeshBasicMaterial({ color: c }))
  ring.position.set(0, y, z)
  ring.rotation.x = angle
  blocks.scene.add(ring)
  return ring
}

export function sanctuary(blocks: Blocks, { s, u }: Key) {
  const noir = s.id === 'noir'
  const { scene } = blocks
  const rng = random(33)
  const ringColors = [u.uLight.value.clone(), u.uDark.value.clone()]
  const rings: Mesh[] = []
  scene.fog = new FogExp2(noir ? '#272737' : '#000207', 0.023)
  for (let i = 0; i < 6; i++) {
    const radius = 7.72 + i * 2.08
    const tint = ringColors[i % 2].clone().multiplyScalar(noir ? 0.7 : 2.45)
    const y = noir ? -10.8 : -3 - i * 2.24
    const ring = halo(blocks, y, radius, 0.043, tint)
    if (!noir) {
      ring.rotation.z = i * 0.67
      rings.push(ring)
      halo(blocks, y - 0.24, radius, 0.011, tint)
      for (let j = 0; j < 96; j++) {
        const a = (j * Math.PI) / 48
        blocks.box(
          radius * Math.sin(a),
          y - 0.59,
          radius * Math.cos(a),
          0.063,
          j % 8 ? 0.094 : 0.58,
          0.08,
          tint,
          true,
          a,
        )
      }
    }
  }
  if (noir) {
    for (let i = 0; i < 210; i++) {
      const r = 9 + rng() * 35,
        a = rng() * Math.PI * 2
      const c = new Color(0.56, 0.58, 0.71).multiplyScalar(rng() * 0.49)
      blocks.pillar(r * Math.cos(a), -11, r * Math.sin(a), 0.014, 5 + rng() * 32, c, true)
    }
    const fog = new Mesh(
      new PlaneGeometry(170, 170),
      new ShaderMaterial({
        uniforms: u,
        side: DoubleSide,
        vertexShader: `varying vec3 vPos;void main(){vPos=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);}`,
        fragmentShader:
          common +
          `varying vec3 vPos;
      void main(){
        vec2 p=vPos.xz;
        float n=fbm(p*.27+uTime*.033);
        float w=fbm(p*1.4+n*4.);
        vec3 col=vec3(.004+.75*pow(n*w,2.)+.19*pow(w,3.));
        gl_FragColor=vec4(col,1.);
      }`,
      }),
    )
    fog.rotation.x = -Math.PI / 2
    fog.position.y = -8.3
    scene.add(fog)
  } else {
    for (let i = 0; i < 5; i++) {
      const hoop = halo(
        blocks,
        0,
        9 + i * 2.15,
        0.047,
        ringColors[i % 2].clone().multiplyScalar(3),
        0.27,
        -16 - i * 4,
      )
      hoop.rotation.y = 0.26
    }
    for (let i = 0; i < 135; i++) {
      const a = rng() * Math.PI * 2,
        r = 10 + rng() * 20
      const c = ringColors[i % 2].clone().multiplyScalar(0.04 + rng() * 0.63)
      blocks.pillar(r * Math.sin(a), -26, r * Math.cos(a), 0.022, rng() * 34 + 9, c, true)
    }
  }
  return (time: number) =>
    rings.forEach((ring, i) => {
      ring.rotation.x = 1.5 + 0.2 * Math.sin(time * 0.33 + i * 0.8)
    })
}

export function atrium(blocks: Blocks, { u }: Key) {
  const rng = random(877)
  blocks.scene.fog = new FogExp2('#251829', 0.022)
  const lamp = new Color(3.6, 1.64, 0.49)
  const dark = '#232131'
  const lit = new Color(0.75, 0.39, 0.11)
  for (let i = 0; i < 18; i++) {
    const a = (i * Math.PI) / 9 + 0.16
    const x = 14 * Math.sin(a),
      z = 14 * Math.cos(a)
    blocks.pillar(x, 0, z, 0.68, 25, dark)
    for (let j = 0; j < 12; j++) {
      const phi = (j * Math.PI) / 6
      const dx = x + Math.cos(phi) * 0.69,
        dz = z + Math.sin(phi) * 0.69
      blocks.pillar(dx, 0, dz, 0.055, 22, j % 4 ? gold : lit, j % 4 === 0)
    }
    for (const y of [-10, -4, 6, 10]) {
      blocks.pillar(x, y, z, 0.97, 0.62, gold)
      for (const off of [-0.37, 0.37]) blocks.pillar(x, y + off, z, 1.08, 0.088, lamp, true)
    }
    const mid = a + Math.PI / 18
    const px = Math.sin(mid) * 12,
      pz = Math.cos(mid) * 12
    // Hanging prisms turn the light into a cascade at different heights.
    const y = i % 3 === 0 ? 2 : -4 - rng() * 2
    blocks.pillar(px, 5 + y * 0.5, pz, 0.034, 10 - y, lit, true)
    blocks.pillar(px, y, pz, 1.24, 0.11, gold)
    blocks.pillar(px, y - 0.1, pz, 1.23, 0.096, lamp, true)
    for (let j = 0; j < 34; j++) {
      const phi = j * 2.4,
        r = 0.18 + rng() * 0.97,
        h = 0.24 + 2.5 * (1 - r * 0.56) * rng()
      const c = lamp.clone().multiplyScalar(0.075 + Math.pow(rng(), 2) * 1.24)
      if (j % 5 === 0) c.copy(u.uDark.value).multiplyScalar(1.8)
      blocks.pillar(
        px + Math.cos(phi) * r,
        y - 0.13 - h * 0.5,
        pz + Math.sin(phi) * r,
        0.056,
        h,
        c,
        true,
        0.21,
      )
    }
    for (let j = 0; j < 12; j++) {
      const da = (j - 5.5) * 0.028
      const r = 19.6
      const h = 2 + Math.cos(da * 10) * 4
      const color = lamp.clone().multiplyScalar(0.034 + rng() * 0.16)
      blocks.box(
        Math.sin(mid + da) * r,
        -6 + h * 0.5,
        Math.cos(mid + da) * r,
        0.44,
        12 + h,
        0.17,
        color,
        true,
        mid + da,
      )
    }
    blocks.box(22 * Math.sin(a), 0.4, 22 * Math.cos(a), 7.78, 42, 0.5, dark, false, a)
  }
  for (const y of [-9.2, -2.6, 8]) {
    for (const r of [13.6, 14.2, 18]) halo(blocks, y, r, 0.084, lit)
  }
  blocks.pillar(0, -12, 0, 26, 0.41, dark)
  for (let i = 0; i < 9; i++) halo(blocks, -11.78, 4.25 + 1.6 * i, 0.051, lit)
}

function flagOnTower(blocks: Blocks, key: Key, at: Vector3, size: number) {
  const cloth = new Mesh(
    new PlaneGeometry(1.35, 1.89, 14, 8),
    new ShaderMaterial({
      uniforms: key.u,
      side: DoubleSide,
      vertexShader:
        common +
        `varying vec2 vUv;
      void main(){vUv=uv;
        vec3 p=position;
        p.z+=.17*uv.x*sin(uv.x*7.+uTime*3.+uv.y*.8);
        p.y-=.18*uv.x;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
      fragmentShader: `varying vec2 vUv;
      void main(){
        vec2 p=abs(vUv-.5);
        if(vUv.y<.21*p.x)discard;
        float crest=abs(p.x+.68*p.y-.24);
        float trim=min(abs(p.x-.43),abs(p.y-.426));
        vec3 c=vec3(.22,.014,.17)*(.86+.14*sin(vUv.x*9.));
        if(crest<.03 || trim<.013)c=vec3(1.,.54,.08);
        gl_FragColor=vec4(c,1.);
      }`,
    }),
  )
  cloth.scale.setScalar(size)
  cloth.position.copy(at)
  cloth.position.x += size * 0.682
  blocks.scene.add(cloth)
}

export function citadel(blocks: Blocks, key: Key) {
  blocks.scene.fog = new FogExp2('#814b69', 0.019)
  const rng = random(248)
  const amber = new Color(4, 1.26, 0.24)
  const roof = '#342248'
  function spire(x: number, y: number, z: number, r: number, flag = false) {
    const height = y + 36
    blocks.pillar(x, y - height * 0.5, z, r, height, stone)
    for (const [h, w] of [
      [0, 1.16],
      [-0.32, 1.12],
      [-0.72, 1.04],
      [-4, 1.03],
      [-9, 1.04],
    ]) {
      blocks.pillar(x, y + h * r, z, w * r, 0.19 * r, gold)
    }
    const rise = 3.28 * r
    blocks.pillar(x, y + rise * 0.5, z, 1.22 * r, rise, roof, false, 0.048)
    blocks.pillar(x, y + rise - 0.28 * r, z, 0.18 * r, 0.81 * r, gold, false, 0.048)
    blocks.pillar(x, y + rise + 0.44 * r, z, 0.042 * r, 1.45 * r, gold)
    if (flag) flagOnTower(blocks, key, new Vector3(x, y + rise + 0.6 * r, z), r * 0.53)
    for (let i = 0; i < 13; i++) {
      const a = (i * Math.PI * 2) / 13
      const dx = Math.sin(a) * r,
        dz = Math.cos(a) * r
      blocks.box(
        x + 1.13 * dx,
        y + 0.18 * r,
        z + 1.13 * dz,
        0.23 * r,
        0.46 * r,
        0.27 * r,
        stone,
        false,
        a,
      )
      for (let l = 0; l < 5; l++) {
        if (rng() > 0.7) continue
        const h = y - (1.8 + l * 2.42) * r
        blocks.box(x + dx, h, z + dz, 0.149 * r, 1.07 * r, 0.072 * r, amber, true, a)
      }
    }
  }
  for (let i = 0; i < 37; i++) {
    const a = i * 2.4,
      r = 20 + rng() * 24
    spire(r * Math.cos(a), -11 + rng() * 24, r * Math.sin(a), 0.85 + rng() * 1.6)
  }
  for (const side of [-1, 1]) {
    spire(side * 10.2, -4, -5.6, 1.41, true)
    spire(side * 13.3, 4, -12.9, 1.59, true)
    spire(side * 6.01, -8.72, -12.72, 1.35, true)
    for (let i = 0; i < 7; i++)
      spire(side * (9 + i * 3.1), -2 + rng() * 5, -17 + i * 2, 0.62 + rng() * 0.48)
    for (let i = 0; i < 28; i++) {
      const x = side * (3 + i * 0.61)
      blocks.box(x, -12, -14, 0.65, 10, 1.36, stone)
      blocks.box(x, -6.85, -14, 0.39, 0.67, 1.24, gold)
      blocks.box(x, -7.58, -13.26, 0.63, 0.17, 0.18, amber, true)
    }
  }
  spire(0, -1.5, -23.5, 2.66, true)
  for (let i = 0; i < 58; i++) {
    const a = (i * Math.PI) / 29
    const x = Math.sin(a) * 8.4,
      z = Math.cos(a) * 8.4
    blocks.box(x, -3.3, z, 0.77, 0.26, 0.58, gold, false, a)
    blocks.pillar(x, -6.1, z, 0.16, 5.6, gold)
    blocks.pillar(x, -3.02, z, 0.17, 0.25, amber, true)
  }
}
