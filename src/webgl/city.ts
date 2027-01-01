import {
  BoxGeometry,
  CanvasTexture,
  Color,
  Group,
  InstancedBufferAttribute,
  InstancedMesh,
  Matrix4,
  Mesh,
  PlaneGeometry,
  ShaderMaterial,
  Vector3,
  CatmullRomCurve3,
  TubeGeometry,
  MeshBasicMaterial,
  AdditiveBlending,
} from 'three'
import { Blocks } from './architecture.ts'
import { common, random, type Key } from './shared.ts'
import facades from './shaders/towers.frag?raw'

function marquee(text: string, ink: Color) {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 1024
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = 'black'
  ctx.fillRect(0, 0, 256, 1024)
  ctx.strokeStyle = ctx.fillStyle = 'white'
  ctx.lineWidth = 6
  ctx.strokeRect(12, 12, 232, 1000)
  ctx.lineWidth = 2
  ctx.strokeRect(23, 23, 210, 978)
  ctx.font = 'bold 148px sans-serif'
  ctx.textAlign = 'center'
  const ja = ctx.measureText('未').width !== ctx.measureText('\uffff').width
  const chars = Array.from(ja && text === 'NEON' ? '未来都市' : text)
  chars.forEach((ch, i) => ctx.fillText(ch, 128, 200 + i * 207, 192))
  for (let i = 0; i < 18; i++) ctx.fillRect(42 + i * 10, 922, 1 + ((i * 7) % 9), 48)
  const tex = new CanvasTexture(canvas)
  const sign = new Mesh(
    new PlaneGeometry(1, 4),
    new ShaderMaterial({
      uniforms: { uMap: { value: tex }, uColor: { value: ink } },
      vertexShader: `varying vec2 vUv;
    void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `uniform vec3 uColor;uniform sampler2D uMap;varying vec2 vUv;
    void main(){float a=texture2D(uMap,vUv).r;
    float blur=texture2D(uMap,vUv,3.).r;
    gl_FragColor=vec4(vec3(.007,.008,.03)+uColor*(.035+3.*a+1.4*blur)*(.84+.16*sin(vUv.y*540.)),1.);}`,
    }),
  )
  return { sign, tex }
}

export function metropolis(key: Key) {
  const blocks = new Blocks(key)
  const rng = random(83901)
  const towers: Matrix4[] = [],
    inks: number[] = []
  const cyan = new Color('#04dfff'),
    pink = new Color('#fd167b'),
    indigo = new Color('#8256ff')
  const glass = new Color('#112148')
  function tower(x: number, roof: number, z: number, w: number, d: number, ink: Color, hero = false) {
    const h = roof + 91
    towers.push(new Matrix4().makeScale(w, h, d).setPosition(x, roof - h / 2, z))
    inks.push(ink.r, ink.g, ink.b, hero ? 0.405 : rng())
    if (hero || rng() > 0.58) {
      blocks.box(x, roof + 0.3, z, w * 0.77, 0.6, d * 0.73, glass)
      blocks.box(x, roof + 0.617, z, w * 0.72, 0.07, d * 0.69, ink.clone().multiplyScalar(1.3), true)
      blocks.box(x, roof + 0.69, z, w * 0.68, 0.16, d * 0.65, glass)
      for (let k = 0; k < 3; k++) {
        const height = rng() * 3 + 0.3,
          px = x + (rng() - 0.5) * w * 0.54
        blocks.pillar(px, roof + 0.5 + height / 2, z, 0.045, height, glass)
        blocks.pillar(px, roof + 0.55 + height, z, 0.07, 0.16, new Color(3.9, 0.013, 0.045), true)
      }
    }
  }
  // The table sits on a high observation deck. The city continues down
  // beneath the railing, so even steep viewing angles have real parallax.
  for (let ring = 0; ring < 6; ring++) {
    const count = 19 + ring * 10,
      radius = 19 + ring * 11
    for (let i = 0; i < count; i++) {
      const phi = ((i + rng() * 0.9) * Math.PI * 2) / count
      const x = Math.sin(phi) * radius,
        z = -Math.cos(phi) * radius
      if (ring === 0 && (z < 3 || (z > 10 && Math.abs(x) < 8))) continue
      const w = 2.6 + rng() * 6,
        d = 2.6 + rng() * 5
      const ink = (x < 0 ? cyan : pink).clone().lerp(indigo, rng() * 0.9)
      if (rng() > 0.86) ink.set(rng() > 0.6 ? '#ff7035' : '#bdfbff')
      const top = -21 + rng() * 32 + ring * 3.1
      tower(x, top, z, w, d, ink)
    }
  }
  const signs: CanvasTexture[] = []
  for (const side of [-1, 1]) {
    const light = side < 0 ? cyan : pink,
      alt = side < 0 ? pink : cyan
    const sx = side * 11.85
    tower(sx, 14, -5.6, 4.95, 5.4, light, true)
    tower(side * 16.4, 28, -11, 3.4, 6, alt, true)
    tower(side * 8.3, 7, -16, 4.1, 4.7, light, true)
    tower(side * 5.55, -8.6, -11, 2.9, 3.8, indigo, true)
    tower(side * 15, 6, 5, 5, 4, light)
    // Ribbed piers and projecting neon on the near facades.
    for (let i = 0; i < 7; i++) {
      const z = -4 - i * 0.55
      blocks.box(sx - side * 2.52, -2, z, 0.19, 27, 0.27, '#142452')
      if (i % 3 === 0)
        blocks.box(sx - side * 2.63, -2, z, 0.052, 25, 0.08, light.clone().multiplyScalar(6), true)
    }
    for (const [text, x, y, z, size, c] of [
      [side < 0 ? 'NEON' : 'NOVA', sx - side * 1.24, -4.2, -2.85, 2.04, light],
      [side > 0 ? 'ECHO' : 'LUX', side * 7.58, -9, -13.55, 1.64, alt],
      [side > 0 ? 'ZEN' : 'AXIS', side * 15.3, 1, -7.92, 1.47, light],
    ] as const) {
      const { sign, tex } = marquee(text, c)
      sign.scale.setScalar(size)
      sign.position.set(x, y, z)
      blocks.scene.add(sign)
      signs.push(tex)
    }
    for (let i = 0; i < 13; i++) {
      const y = 1 - i * 1.55
      blocks.box(sx, y, -2.87, 5, 0.08, 0.13, i % 3 === 0 ? light.clone().multiplyScalar(2) : glass, true)
    }
  }
  const geo = new BoxGeometry()
  geo.setAttribute('ink', new InstancedBufferAttribute(new Float32Array(inks), 4))
  const buildings = new InstancedMesh(
    geo,
    new ShaderMaterial({
      uniforms: key.u,
      fragmentShader: common + facades,
      vertexShader: `attribute vec4 ink;
    varying vec3 vPos,vLocal,vN,vSize; varying vec4 vInk;
    void main(){
      vPos=(instanceMatrix*vec4(position,1.)).xyz;
      vSize=vec3(instanceMatrix[0].x,instanceMatrix[1].y,instanceMatrix[2].z);
      vLocal=position+.5;vN=normal;vInk=ink;
      gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
    }`,
    }),
    towers.length,
  )
  towers.forEach((pose, i) => buildings.setMatrixAt(i, pose))
  blocks.scene.add(buildings)
  // Two suspended transit lines, with headlights travelling in opposite directions.
  const cars: { route: CatmullRomCurve3; train: Group; start: number }[] = []
  for (let k = 0; k < 2; k++) {
    const side = k === 0 ? -1 : 1
    const waypoints = [
      [-34, -19],
      [-13, -8],
      [-6.8, -5.4],
      [7, -6],
      [16, -2],
      [22, 21],
    ]
    const route = new CatmullRomCurve3(
      waypoints.map(([x, z]) => new Vector3(x * side, -4.25 - k * 7, z + 1.55 * k)),
    )
    const lamp = (k === 0 ? cyan : pink).clone().multiplyScalar(4.2)
    for (const [offset, radius, color] of [
      [0, 0.38, new Color('#0a132e')],
      [0.32, 0.075, lamp],
      [-0.22, 0.047, lamp],
    ] as const) {
      const track = new Mesh(new TubeGeometry(route, 80, radius, 8), new MeshBasicMaterial({ color }))
      track.position.y = offset
      blocks.scene.add(track)
    }
    for (let i = 0; i < 5; i++) {
      const train = new Group()
      const body = new Mesh(new BoxGeometry(0.24, 0.13, 1.33), new MeshBasicMaterial({ color: glass }))
      const head = new Mesh(
        new BoxGeometry(0.26, 0.095, 0.25),
        new MeshBasicMaterial({ color: new Color(6, 7, 9) }),
      )
      const tail = new Mesh(
        new BoxGeometry(0.18, 0.034, 1.3),
        new MeshBasicMaterial({ color: k ? cyan : pink, blending: AdditiveBlending }),
      )
      head.position.z = 0.61
      tail.position.y = 0.08
      train.add(body, head, tail)
      blocks.scene.add(train)
      cars.push({ train, route, start: i / 5 })
    }
  }
  return {
    scene: blocks.finish(),
    dispose: () => signs.forEach((t) => t.dispose()),
    animate(t: number) {
      cars.forEach(({ train, route, start }) => {
        const a = (t * 0.064 + start) % 1
        train.position.copy(route.getPointAt(a))
        train.position.y += 0.52
        train.lookAt(train.position.clone().add(route.getTangentAt(a)))
      })
    },
  }
}
