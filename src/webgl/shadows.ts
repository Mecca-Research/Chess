import {
  LinearMipmapLinearFilter,
  ShaderMaterial,
  WebGLRenderTarget,
  type Scene,
  type WebGLRenderer,
  type Camera,
} from 'three'

// The board is the only shadow receiver. Project the silhouettes along
// the key light straight into its UV space and retain occluder height.
// This also works for a piece in the air, with no light-space bias or acne.
export function shadows(renderer: WebGLRenderer, side: number) {
  const map = new WebGLRenderTarget(side, side, {
    generateMipmaps: true,
    minFilter: LinearMipmapLinearFilter,
  })
  const silhouette = new ShaderMaterial({
    vertexShader: `varying float height;
      void main(){
        vec3 world=(modelMatrix*vec4(position,1.)).xyz;
        vec2 landing=world.xz-world.y*vec2(.49,-.68);
        height=world.y;
        gl_Position=vec4(landing*vec2(.25,-.25),.995-height*.72,1.);
      }`,
    fragmentShader: `varying float height;
      void main(){
        gl_FragColor=vec4(1.,min(height*.65,1.),0.,1.);
      }`,
  })
  return {
    texture: map.texture,
    cast(scene: Scene, camera: Camera) {
      renderer.setRenderTarget(map)
      renderer.clear()
      scene.overrideMaterial = silhouette
      renderer.render(scene, camera)
      scene.overrideMaterial = null
    },
    dispose() {
      silhouette.dispose()
      map.dispose()
    },
  }
}
