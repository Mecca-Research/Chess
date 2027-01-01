import {
  BackSide,
  Color,
  DoubleSide,
  Group,
  Mesh,
  RingGeometry,
  ShaderMaterial,
  SphereGeometry,
  Vector3,
  AdditiveBlending,
} from 'three'
import { common, random, type Key } from './shared.ts'
import type { Blocks } from './architecture.ts'

const vertexShader = `varying vec3 vN,vPos,vLocal;
void main(){
  vN=mat3(modelMatrix)*normal;
  vLocal=position;
  vPos=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
}`
export function system(blocks: Blocks, { u }: Key) {
  const planets: Group[] = []
  function planet(at: Vector3, r: number, main: boolean, ring: boolean) {
    const group = new Group()
    group.position.copy(at)
    group.scale.setScalar(r)
    group.rotation.set(main ? 0.32 : -0.35, 0.45, main ? -0.37 : 0.36)
    planets.push(group)
    const uniforms = {
      ...u,
      base: { value: new Color(main ? '#577cff' : '#d5693e') },
      ice: { value: new Color(main ? '#9df1ff' : '#ffe3a5') },
    }
    const sphere = new SphereGeometry(1, 96, 64)
    group.add(
      new Mesh(
        sphere,
        new ShaderMaterial({
          uniforms,
          vertexShader,
          fragmentShader:
            common +
            `varying vec3 vN,vPos,vLocal;
      uniform vec3 base,ice;
      void main(){
        vec3 n=normalize(vN);
        vec3 ray=normalize(cameraPosition-vPos);
        float f=pow(1.-satur(dot(n,ray)),3.);
        float light=satur(dot(n,normalize(vec3(.9,.43,.22)))+.042);
        vec2 p=vLocal.xy+vLocal.z*.24;
        float swirl=fbm(p*6.+uTime*.012);
        float lat=vLocal.y+swirl*.079;
        float bands=fbm(vec2(p.x*3.,lat*49.)+swirl*.35);
        float gas=fbm(vec2(p.x*9.,lat*165.));
        vec3 ground=mix(base*.32,ice,smoothstep(.33,.77,bands*.8+gas*.2));
        vec3 c=ground*(.047+.88*light)+vec3(.006,.003,.024);
        c+=ice*f*light*3.+base*f*.46;
        gl_FragColor=vec4(c,1.);
      }`,
        }),
      ),
    )
    const atmosphere = new Mesh(
      sphere,
      new ShaderMaterial({
        transparent: true,
        blending: AdditiveBlending,
        depthWrite: false,
        side: BackSide,
        uniforms,
        vertexShader,
        fragmentShader:
          common +
          `varying vec3 vN,vPos;uniform vec3 base;
      void main(){float a=abs(dot(normalize(vN),normalize(vPos-cameraPosition)));
        gl_FragColor=vec4(base,.91*smoothstep(.16,.38,a));}`,
      }),
    )
    atmosphere.scale.setScalar(1.081)
    group.add(atmosphere)
    if (ring) {
      const rings = new Mesh(
        new RingGeometry(1.19, 2.12, 180),
        new ShaderMaterial({
          uniforms,
          vertexShader,
          transparent: true,
          depthWrite: false,
          side: DoubleSide,
          fragmentShader:
            common +
            `varying vec3 vLocal;
        void main(){float r=length(vLocal);
          float band=n2(vec2(r*167.,13.6));
          vec3 col=mix(vec3(.24,.23,.63),vec3(.92,.64,.47),band);
          float density=(.17+.41*band)*smoothstep(1.19,1.4,r)*(1.-smoothstep(1.64,2.12,r));
          if(abs(r-1.65)<.034 || abs(r-1.42)<.014)density*=.12;
          gl_FragColor=vec4(col,density);
        }`,
        }),
      )
      rings.rotation.x = -Math.PI / 2
      group.add(rings)
    }
    blocks.scene.add(group)
  }
  planet(new Vector3(-30, -23, -34), 17, true, true)
  planet(new Vector3(19, -11, -15), 5, false, false)
  planet(new Vector3(-10, 5, -40), 12, true, true)
  planet(new Vector3(36, 3, 7), 9, false, true)
  return (t: number) => {
    for (const p of planets) p.rotation.y = 0.45 + t * 0.018
  }
}

// March through finite banks. Unlike a sky texture these have a front and
// back boundary and the sunward sampling point moves in world coordinates.
export function clouds(blocks: Blocks, { u }: Key) {
  const rng = random(1723)
  const sphere = new SphereGeometry(1, 24, 16)
  const material = new ShaderMaterial({
    uniforms: u,
    vertexShader,
    transparent: true,
    depthWrite: false,
    fragmentShader:
      common +
      `varying vec3 vLocal,vPos;
    uniform mat4 modelMatrix;
    float volume(vec3 p){
      vec2 q=p.xz+vec2(.22,.68)*p.y;
      return fbm(q*3.+uTime*.009)*.57+fbm(q*12.)*.43;
    }
    void main(){
      vec3 ray=normalize(vPos-cameraPosition);
      vec3 d=normalize(ray/vec3(1.,.55,1.));
      float dist=max(.0,-2.*dot(vLocal,d));
      float stepSize=dist/7.;
      float cloud=0.;
      vec3 light=vec3(0.);
      for(int i=0;i<7;i++){
        vec3 local=vLocal+d*stepSize*(float(i)+.5);
        vec3 p=local+modelMatrix[3].xyz*.2;
        float a=volume(p);
        float density=satur((a*1.38-.04-dot(local,local))*1.24);
        float soft=fbm((p.xz+uSunDir.xz*.18)*3.);
        float bounce=.16+.43*local.y+.95*(a-soft);
        vec3 l=mix(vec3(.023,.078,.23),vec3(1.91,.92,.52),satur(bounce));
        l+=uSun*pow(satur(dot(ray,uSunDir)),6.)*(.8+.4*local.y);
        light+=l*density*(1.-cloud);
        cloud+=density*(1.-cloud);
        if(cloud>.985)break;
      }
      gl_FragColor=vec4(light/max(.001,cloud),cloud*smoothstep(0.,.6,dist));
    }`,
  })
  for (let i = 0; i < 28; i++) {
    const a = i * 2.4,
      r = 13 + rng() * 26
    const cloud = new Mesh(sphere, material)
    cloud.position.set(Math.sin(a) * r, -5 - rng() * r * 0.72, Math.cos(a) * r)
    cloud.scale.set(1, 0.55, 1).multiplyScalar(4 + rng() * 6)
    blocks.scene.add(cloud)
  }
}
