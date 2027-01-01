import { PerspectiveCamera, Plane, Raycaster, Vector2, Vector3, MathUtils } from 'three'
import type { Point } from '../surface.ts'
import type { Square } from 'chess.js'
export function center(square: Square) {
  return new Vector3(square.charCodeAt(0) - 100.5, 0, 4.5 - Number(square[1]))
}

const floor = new Plane(new Vector3(0, 1, 0))
const rad = MathUtils.degToRad
export class View {
  camera = new PerspectiveCamera(32, 1, 0.067, 520)
  mirror = new PerspectiveCamera()
  ray = new Raycaster()
  aim = new Vector3()
  explore = false
  tilt = 11
  turn = 32
  range = 8
  height = 740
  rect!: DOMRect
  bounds!: DOMRect
  layout(host: HTMLElement, height: number) {
    this.height = height
    this.rect = host.getBoundingClientRect()
    this.bounds = document.getElementById('game')!.getBoundingClientRect()
    this.update()
  }
  update() {
    const { camera, aim, rect, bounds } = this
    camera.aspect = bounds.width / bounds.height
    let dx = 0,
      dy = 0
    if (!this.explore) {
      const pitch = rad(this.height === 1000 ? 73 : this.height > 800 ? 56 : 46)
      const distance = this.height === 1000 ? 48 : 21
      aim.set(0, 0, 0)
      camera.position.set(0, distance * Math.sin(pitch), distance * Math.cos(pitch))
      camera.lookAt(aim)
      camera.updateMatrixWorld()
      const extents = [
        [4.39, -0.4, 4.39],
        [4.39, 0, 4.39],
        [4.39, 0.06, -4.39],
        [3.7, 1.36, -3.55],
      ].map(([x, y, z]) => {
        const v = new Vector3(x, y, z).applyMatrix4(camera.matrixWorldInverse)
        return v.multiplyScalar(-1 / v.z)
      })
      const top = Math.max(...extents.map((v) => v.y)),
        bottom = Math.min(...extents.map((v) => v.y))
      const half = Math.max(...extents.map((v) => v.x))
      const focal = Math.min(rect.width / (half * 2), rect.height / (top - bottom)) * 0.995
      camera.fov = MathUtils.radToDeg(2 * Math.atan(bounds.height / (2 * focal)))
      dx = 1 - (2 * (rect.left - bounds.left + rect.width / 2)) / bounds.width
      dy =
        (2 * (rect.top - bounds.top + rect.height / 2)) / bounds.height -
        1 +
        ((top + bottom) * focal) / bounds.height
    } else {
      camera.fov = 34
      const pitch = rad(this.tilt),
        theta = rad(this.turn)
      camera.position.setFromSphericalCoords(this.range, Math.PI / 2 - pitch, theta).add(aim)
      camera.lookAt(aim)
    }
    camera.updateProjectionMatrix()
    camera.projectionMatrix.elements[8] = dx
    camera.projectionMatrix.elements[9] = dy
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
    camera.updateMatrixWorld()
    // Two matching frusta, reflected about the playing surface (world Y=0).
    this.mirror.copy(camera)
    this.mirror.position.y *= -1
    this.mirror.lookAt(aim.x, -aim.y, aim.z)
    this.mirror.projectionMatrix.elements[9] = -dy
    this.mirror.projectionMatrixInverse.copy(this.mirror.projectionMatrix).invert()
    this.mirror.updateMatrixWorld()
  }
  project(p: Vector3) {
    const { bounds, rect } = this
    p.project(this.camera)
    return {
      x: (((p.x + 1) * 0.5 * bounds.width + bounds.left - rect.left) * 1000) / rect.width,
      y: (((1 - p.y) * 0.5 * bounds.height + bounds.top - rect.top) * this.height) / rect.height,
    }
  }
  square(s: Square) {
    return [
      [-0.5, -0.5],
      [0.5, -0.5],
      [0.5, 0.5],
      [-0.5, 0.5],
    ].map(([x, z]) => this.project(center(s).add(new Vector3(x, 0, z))))
  }
  point(p: Point) {
    const { bounds, rect } = this
    const x = ((p.x / 1000) * rect.width + rect.left - bounds.left) / bounds.width
    const y = ((p.y / this.height) * rect.height + rect.top - bounds.top) / bounds.height
    this.ray.setFromCamera(new Vector2(x * 2 - 1, 1 - y * 2), this.camera)
    return this.ray.ray.intersectPlane(floor, new Vector3())!
  }
}
