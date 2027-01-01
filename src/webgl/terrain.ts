import {
  BufferGeometry,
  Euler,
  Color,
  ConeGeometry,
  DoubleSide,
  InstancedMesh,
  Matrix4,
  Mesh,
  PlaneGeometry,
  Quaternion,
  ShaderMaterial,
  Vector3,
} from 'three'
import { attribute, common, flag, random, type Key } from './shared.ts'
import type { Blocks } from './architecture.ts'
import alpine from './shaders/alpine.frag?raw'
import water from './shaders/water.frag?raw'

function relief() {
  const rng = random(9864)
  const grid = Float32Array.from({ length: 65536 }, () => rng())
  function value(x: number, y: number) {
    const i = Math.floor(x),
      j = Math.floor(y)
    const at = (k: number, l: number) => grid[(k & 255) + ((l & 255) << 8)]
    const a = x - i,
      b = y - j
    return (
      (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) +
      (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b
    )
  }
  return (x: number, z: number) => {
    const r = Math.hypot(x, z)
    let n = 0,
      scale = 0.091,
      amp = 1
    for (let i = 0; i < 6; i++) {
      n += amp * (0.44 - Math.abs(value(x * scale + 1.9, z * scale + 2.5) - 0.51))
      scale *= 2.07
      amp *= 0.51
    }
    const valley = 0.48 + 0.52 * Math.min(1, Math.abs(x + z * 0.27) / (Math.max(0.1, r) * 0.53))
    const band = Math.sin(r * 0.21 - 2)
    const ridge = valley * (0.35 + n + 0.31 * band)
    return (
      -24 + Math.max(0, r - 8) * 0.47 + ridge * (8 + r * 0.42) - Math.max(0, 1 - Math.abs(x) / 14) * 6
    )
  }
}
const vertex = `varying vec3 vPos,vN;
 void main(){vPos=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`

export function mountains(blocks: Blocks, key: Key) {
  const { s, u } = key
  const randomize = random(843)
  const height = relief()
  const points: number[] = [],
    triangles: number[] = []
  const segments = 246
  for (let y = 0; y <= segments; y++) {
    for (let x = 0; x <= segments; x++) {
      const i = points.length / 3
      const wx = (x - segments * 0.5 + (randomize() - 0.5) * 0.29) * 0.46
      const wz = (y - segments * 0.5 + (randomize() - 0.5) * 0.29) * 0.46
      points.push(wx, height(wx, wz), wz)
      if (x && y) triangles.push(i, i - 1, i - segments - 1, i - 1, i - segments - 2, i - segments - 1)
    }
  }
  const geo = new BufferGeometry()
  geo.setAttribute('position', attribute(points))
  geo.setIndex(triangles)
  geo.computeVertexNormals()
  blocks.scene.add(
    new Mesh(
      geo,
      new ShaderMaterial({
        defines: flag(s),
        uniforms: u,
        side: DoubleSide,
        vertexShader: vertex,
        fragmentShader: common + alpine,
      }),
    ),
  )
  const y = s.id === 'ice' ? -9.6 : -11.7
  const lake = new PlaneGeometry(170, 170).rotateX(-Math.PI / 2).translate(0, y, 0)
  blocks.scene.add(
    new Mesh(
      lake,
      new ShaderMaterial({
        defines: flag(s),
        uniforms: u,
        vertexShader: vertex,
        fragmentShader: common + water,
      }),
    ),
  )
  if (s.id !== 'alps') return
  const forest = new InstancedMesh(
    new ConeGeometry(1, 1, 9, 4),
    new ShaderMaterial({
      uniforms: u,
      vertexColors: false,
      vertexShader: `varying vec3 vPos,vTint;
    void main(){vec3 local=position;local.xz*=.69+.36*fract(dot(local,vec3(7.6,8.7,5.43)));vPos=(instanceMatrix*vec4(local,1.)).xyz;
    vTint=instanceColor*(.45+.55*max(dot(normal,vec3(.77,.56,-.4)),0.));
    gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);}`,
      fragmentShader:
        common +
        `varying vec3 vPos,vTint;
    void main(){gl_FragColor=vec4(mist(vPos,vTint),1.);}`,
    }),
    4500,
  )
  let n = 0
  for (let i = 0; i < 3600 && n < 4500; i++) {
    const x = (randomize() - 0.5) * 64,
      z = (randomize() - 0.5) * 64
    const y = height(x, z)
    if (y < -11.7 || y > -4.5) continue
    const h = 0.45 + randomize() * 1.22
    for (let j = 0; j < 3; j++) {
      const w = h * (0.19 - 0.034 * j)
      forest.setMatrixAt(
        n,
        new Matrix4().makeScale(w, h * 0.68, w).setPosition(x, y + h * (0.27 + j * 0.21), z),
      )
      forest.setColorAt(n++, new Color('#132d39').multiplyScalar(0.45 + randomize() * 0.94))
    }
  }
  forest.count = n
  blocks.scene.add(forest)
}

export function shards(blocks: Blocks, { s, u }: Key) {
  const rng = random(432)
  const pos: number[] = []
  const ice = s.id === 'ice'
  for (let cluster = 0; cluster < 26; cluster++) {
    const a = (cluster * Math.PI) / 13
    const r = 8 + rng() * 11
    const x = r * Math.sin(a),
      z = r * Math.cos(a)
    const y = ice ? -10 : -8.2
    const spire = 2 + rng() * 10
    for (let i = 0; i < 12; i++) {
      const h = spire * (i ? 0.13 + rng() * 0.59 : 1.3),
        w = h * (0.05 + rng() * 0.13)
      const tilt = new Quaternion().setFromEuler(
        new Euler((rng() - 0.5) * 1.14, rng() * 2, (rng() - 0.5) * 0.78),
      )
      const root = new Vector3(x + (rng() - 0.5) * 4, y - 1, z + (rng() - 0.5) * 4)
      function corner(j: number, l: number) {
        const phi = (j * Math.PI) / 3
        const v = new Vector3(
          w * Math.cos(phi),
          l ? h * 0.77 + 0.14 * h * Math.sin(phi) : 0,
          w * Math.sin(phi),
        )
        if (l === 2) v.set(w * 0.36, h, 0)
        return v.applyQuaternion(tilt).add(root).toArray()
      }
      for (let j = 0; j < 6; j++) {
        const A = corner(j, 0),
          B = corner(j + 1, 0),
          C = corner(j + 1, 1),
          D = corner(j, 1),
          E = corner(j, 2)
        pos.push(...A, ...C, ...B, ...A, ...D, ...C, ...D, ...E, ...C)
      }
    }
  }
  const geo = new BufferGeometry()
  geo.setAttribute('position', attribute(pos))
  blocks.scene.add(
    new Mesh(
      geo,
      new ShaderMaterial({
        defines: flag(s),
        uniforms: u,
        side: DoubleSide,
        vertexShader: vertex,
        fragmentShader:
          common +
          `
    varying vec3 vPos;
    void main(){
      vec3 n=normalize(cross(dFdx(vPos),dFdy(vPos)));
      vec3 ray=normalize(vPos-cameraPosition);
      vec3 r=reflect(ray,n);
      float cut=pow(1.-abs(dot(n,ray)),3.);
      float gleam=pow(abs(dot(r,normalize(vec3(.82,.38,-1.)))),9.);
      float cloud=fbm(vPos.xz*2.4+vPos.y*.77);
      vec3 c=mix(uGround,uLight,(.45+.41*n.y)*(.07+.21*cloud));
      c+=uLight*(gleam*.83+cut*.61+pow(satur(r.y),8.)*.35);
      #ifdef ICE
        c+=vec3(.014,.085,.19)+uLight*.16*cloud;
      #else
        c*=.35;
      #endif
      gl_FragColor=vec4(mist(vPos,c),1.);
    }`,
      }),
    ),
  )
}
