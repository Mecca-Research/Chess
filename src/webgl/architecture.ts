import {
  BoxGeometry,
  Color,
  InstancedMesh,
  Matrix4,
  MeshBasicMaterial,
  Quaternion,
  Scene,
  Vector3,
  type BufferGeometry,
  type Material,
  CylinderGeometry,
  MeshStandardMaterial,
  HemisphereLight,
  DirectionalLight,
} from 'three'
import type { Key } from './shared.ts'

type Layer = { geo: BufferGeometry; mat: Material; poses: Matrix4[]; colors: Color[] }
const upright = new Vector3(0, 1, 0)
// Batch repeating architecture by shape. Tint and transformation are per instance.
export class Blocks {
  private batches = new Map<string, Layer>()
  readonly scene = new Scene()
  private materials = [
    new MeshStandardMaterial({ roughness: 0.38, metalness: 0.34 }),
    new MeshBasicMaterial(),
  ]
  constructor({ s, u }: Key) {
    const sun = new DirectionalLight(u.uSun.value, 3.2)
    sun.position.copy(u.uSunDir.value).multiplyScalar(20)
    sun.position.y = 18
    this.scene.add(sun, new HemisphereLight(s.sun, s.horizon, 1.15))
  }
  private add(
    type: string,
    light: boolean,
    geom: () => BufferGeometry,
    color: Color | string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    angle = 0,
    axis = upright,
  ) {
    const key = type + light
    let b = this.batches.get(key)
    if (!b) {
      b = { geo: geom(), mat: this.materials[Number(light)], poses: [], colors: [] }
      this.batches.set(key, b)
    }
    b.poses.push(
      new Matrix4().compose(
        new Vector3(x, y, z),
        new Quaternion().setFromAxisAngle(axis, angle),
        new Vector3(w, h, d),
      ),
    )
    b.colors.push(new Color(color))
  }
  box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: Color | string,
    light = false,
    angle = 0,
  ) {
    this.add('box', light, () => new BoxGeometry(), c, x, y, z, w, h, d, angle)
  }
  pillar(
    x: number,
    y: number,
    z: number,
    r: number,
    h: number,
    c: Color | string,
    light = false,
    ratio = 1,
    tilt = 0,
  ) {
    this.add(
      'column' + ratio,
      light,
      () => new CylinderGeometry(ratio, 1, 1, 16),
      c,
      x,
      y,
      z,
      r,
      h,
      r,
      tilt,
      new Vector3(0, 0, 1),
    )
  }
  finish() {
    for (const { geo, mat, poses, colors } of this.batches.values()) {
      const mesh = new InstancedMesh(geo, mat, poses.length)
      poses.forEach((pose, i) => {
        mesh.setMatrixAt(i, pose)
        mesh.setColorAt(i, colors[i])
      })
      this.scene.add(mesh)
    }
    this.batches.clear()
    return this.scene
  }
}
