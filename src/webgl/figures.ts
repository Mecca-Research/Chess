import { BufferAttribute, BufferGeometry, Color, Mesh, Scene, ShaderMaterial, type Texture } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import type { PieceSymbol, Square } from 'chess.js'
import type { Marks } from '../pieces.ts'
import { pieceNames } from '../scenes.ts'
import type { Match } from '../game.ts'
import { common, flag, type Key } from './shared.ts'
import fragment from './shaders/piece.frag?raw'
import { center, type View } from './view.ts'

type Models = Record<PieceSymbol, BufferGeometry>
export async function loadModels() {
  const gltf = await new GLTFLoader()
    .setMeshoptDecoder(MeshoptDecoder)
    .loadAsync(import.meta.env.BASE_URL + 'models/neon.glb')
  gltf.scene.updateMatrixWorld(true)
  const models = {} as Models
  for (const id of Object.keys(pieceNames) as PieceSymbol[]) {
    gltf.scene.getObjectByName(pieceNames[id])?.traverse((child) => {
      if (!(child instanceof Mesh)) return
      // Unpack the quantized node transform once before instancing the set.
      const geo = new BufferGeometry()
      for (const attr of ['position', 'normal', 'color']) {
        const source = child.geometry.getAttribute(attr)
        const data = new BufferAttribute(new Float32Array(source.count * 3), 3)
        for (let i = 0; i < source.count; i++)
          data.setXYZ(i, source.getX(i), source.getY(i), source.getZ(i))
        geo.setAttribute(attr, data)
      }
      geo.setIndex(child.geometry.index)
      geo.applyMatrix4(child.matrixWorld)
      models[id] = geo
    })
    if (!models[id]) throw Error('Missing model ' + id)
  }
  return models
}
export function army({ s, u }: Key, models: Models, env: Texture) {
  const scene = new Scene()
  const materials = new Map<string, ShaderMaterial>()
  const pool: Mesh<BufferGeometry, ShaderMaterial>[] = []
  const sides = { w: s.ivory, b: s.ebony }
  function surface(side: 'b' | 'w', variant: string) {
    const tag = side + variant
    const [tint, finish] = sides[side]
    if (!materials.has(tag))
      materials.set(
        tag,
        new ShaderMaterial({
          defines: { ...flag(s), [finish.toUpperCase()]: 1 },
          uniforms: {
            ...u,
            uEnv: { value: env },
            uInk: { value: new Color(tint) },
            uLift: { value: 0 },
            uLoss: { value: 0 },
          },
          vertexColors: true,
          vertexShader: `varying vec3 vPos,vNormal,vPart,vLocal;
        void main(){
          vPos=(modelMatrix*vec4(position,1.)).xyz;
          vNormal=mat3(modelMatrix)*(normal/vec3(dot(modelMatrix[0].xyz,modelMatrix[0].xyz),dot(modelMatrix[1].xyz,modelMatrix[1].xyz),dot(modelMatrix[2].xyz,modelMatrix[2].xyz)));
          vPart=color.rgb;
          vLocal=position;
          gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,
          fragmentShader: common + fragment,
        }),
      )
    return materials.get(tag)!
  }
  return {
    scene,
    pool,
    dispose() {
      materials.forEach((m) => m.dispose())
    },
    pose(match: Match, marks: Marks, view: View) {
      let count = 0
      const move = marks.motion?.move,
        t = marks.motion?.progress ?? 1
      const travel = t * t * (3 - 2 * t)
      function place(square: Square, type: PieceSymbol, side: 'w' | 'b', loss = 0) {
        const pos = center(square)
        const selected = marks.selected === square && !view.explore
        const moving = move?.to === square && !loss
        if (moving) {
          pos.lerp(center(move.from), 1 - travel)
          pos.y = Math.sin(travel * Math.PI) * (move.piece === 'n' ? 0.84 : 0.19)
          if (move.promotion && t < 0.75) type = 'p'
        } else if (
          move?.piece === 'k' &&
          side === move.color &&
          type === 'r' &&
          square[1] === move.to[1]
        ) {
          if (move.isKingsideCastle() && square[0] === 'f') pos.x += 2 * (1 - travel)
          if (move.isQueensideCastle() && square[0] === 'd') pos.x -= 3 * (1 - travel)
        }
        if (selected) {
          if (marks.drag) pos.copy(view.point(marks.drag))
          pos.y = marks.drag ? 0.34 : 0.14
        }
        const mat = surface(side, loss ? 'capture' : selected ? 'selected' : '')
        mat.uniforms.uLift.value = selected ? 1 : 0
        mat.uniforms.uLoss.value = loss
        let object = pool[count++]
        if (!object) {
          object = new Mesh(models[type], mat)
          scene.add(object)
          pool.push(object)
        }
        object.material = mat
        object.geometry = models[type]
        object.userData.square = square
        object.userData.side = side
        object.rotation.y =
          type === 'n' ? (square[0] < 'e' ? 0.32 : Math.PI - 0.32) * (side === 'b' ? 1 : -1) : 0
        object.position.copy(pos)
        object.scale.set(1, (view.explore ? 1 : 0.82) * (1 - loss * 0.58), 1)
        object.visible = true
      }
      for (const piece of match.chess.board().flat())
        if (piece) place(piece.square, piece.type, piece.color)
      if (move?.captured && t < 0.79) {
        const square = move.isEnPassant() ? ((move.to[0] + move.from[1]) as Square) : move.to
        place(square, move.captured, move.color === 'w' ? 'b' : 'w', Math.max(0.001, t / 0.79))
      }
      for (let i = count; i < pool.length; i++) pool[i].visible = false
    },
  }
}
