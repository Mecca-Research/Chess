import { AdditiveBlending, BufferGeometry, Points, ShaderMaterial, type Scene } from 'three'
import { attribute, common, flag, random, type Key } from './shared.ts'

export function particles(scene: Scene, { s, u }: Key) {
  const rng = random(117)
  const coords: number[] = []
  const count = s.id === 'city' ? 2400 : s.id === 'ice' ? 1450 : 490
  for (let i = 0; i < count; i++) {
    const a = rng() * Math.PI * 2,
      r = 6 + rng() * 16
    coords.push(r * Math.sin(a), rng() * 25 - 12, r * Math.cos(a))
  }
  const geo = new BufferGeometry()
  geo.setAttribute('position', attribute(coords))
  const sparks = new Points(
    geo,
    new ShaderMaterial({
      blending: AdditiveBlending,
      depthWrite: false,
      transparent: true,
      uniforms: u,
      defines: flag(s),
      vertexShader:
        common +
        `varying vec3 vTint;
    void main(){
      vec3 p=position;
      float seed=fract(dot(p.xz,vec2(1.71,2.48)));
      float speed=.44;
      float radius=47.;
      #ifdef CITY
        speed=-8.-3.*seed;
        radius=155.;
      #elif defined(ICE)
        speed=-1.5-seed*.48;
        p.x+=sin(.54*uTime+seed*22.);
      #else
        p.x+=.3*sin(.82*uTime+seed*29.);
      #endif
      p.y=mod(p.y+12.+uTime*speed,25.)-12.;
      vec4 eye=viewMatrix*vec4(p,1.);
      vTint=mix(uLight,uDark,seed)*(.3+seed*1.7)*smoothstep(2.,6.,-eye.z);
      gl_PointSize=clamp(radius*(.43+seed)/(-eye.z),1.,25.);
      gl_Position=projectionMatrix*eye;
    }`,
      fragmentShader: `varying vec3 vTint;
    void main(){
      vec2 p=gl_PointCoord-.5;
      #ifdef CITY
        p.x=(p.x+.15*p.y)*6.;
        float a=.38*exp(-12.*dot(p,p));
      #else
        float a=exp(-14.*dot(p,p));
      #endif
      gl_FragColor=vec4(vTint*a,1.);
    }`,
    }),
  )
  sparks.frustumCulled = false
  sparks.renderOrder = 40
  scene.add(sparks)
}
