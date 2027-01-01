varying vec3 vPos, vNormal, vPart, vLocal;
uniform samplerCube uEnv;
uniform vec3 uInk, uWhite, uBlack;
uniform float uLift;
uniform float uLoss;

// Sample the local light probe and a small overhead softbox rig. Keep the
// strip sources analytic so their reflections stay sharp on the turned brass.
vec3 studio(vec3 r, float rough) {
  vec3 L=textureLod(uEnv,r,rough).rgb;
  vec2 p=r.xz/(abs(r.y)+.04);
  float w=.025+rough*.06;
  float key=1.-smoothstep(.08,.08+w,abs(p.x+.52));
  float bar=1.-smoothstep(.025,.025+w,abs(p.y-.54));
  vec3 sheen=(vec3(1.,.96,.89)*key*4.2+bar*3.*vec3(.74,.9,1.))*smoothstep(.28,.7,r.y);
  float band=pow(max(0.,1.-abs(r.y-.19)),17.);
  float kick=pow(max(0.,1.-abs(abs(r.x)-.78)),18.);
  return L*.93+sheen+vec3(.31,.4,.69)*band+
       mix(uLight,uDark,smoothstep(-.8,.8,r.x))*(2.2*kick+.17)*smoothstep(-.36,.1,r.y);
}

void main(){
  if(uLoss>0. && fbm(vLocal.xz*22.+vLocal.y*15.) < uLoss*1.45-.22) discard;
  vec3 n=normalize(vNormal);
  vec3 I=normalize(vPos-cameraPosition);
  vec3 r=reflect(I,n);
  float nv=satur(dot(-I,n));
  float f=pow(1.-nv,4.);
  float y=vLocal.y;
  vec3 ink=uInk;
  float gloss=0.;
  vec3 metal=vec3(1.,.71,.32);
  #if defined(CITY) || defined(GLOW) || defined(ICE) || defined(NOIR)
    metal=mix(ink,vec3(1.),.46);
  #endif
  vec3 hemi=mix(uGround,uHorizon*.5+.36,n.y*.5+.5);
  vec3 diffuse=hemi*.46+.084+.79*satur(dot(n,uSunDir))*uSun+vec3(.19,.22,.33)*satur(dot(n,normalize(vec3(-1.,1.,1.))));
  vec3 color;
  #ifdef FROST
    gloss=1.4;
  #endif
  vec3 env=studio(r,gloss);
  float spec=pow(satur(dot(r,uSunDir)),180.)*7.;
  #if defined(CRYSTAL) || defined(FROST)
    // Approximate the exit through the opposite wall of a finite glass
    // volume. Trace the transmitted ray onto the board or into the city.
    vec3 t=refract(I,n,1./1.53);
    vec3 wall=normalize(-n + t*1.47);
    vec3 ray=refract(t,-wall,1.5);
    if(dot(ray,ray)<.1)ray=reflect(t,wall);
    vec3 exitP=vPos+t*(.16+.26*nv);
    vec2 hit=exitP.xz-ray.xz*exitP.y/min(-.001,ray.y);
    vec3 tile=mix(uBlack,uWhite,mod(floor(hit.x)+floor(hit.y)+1.,2.));
    vec3 offset=.024*wall;
    vec3 through=vec3(textureCube(uEnv,ray+offset).r,textureCube(uEnv,ray).g,textureCube(uEnv,ray-offset).b);
    if(ray.y<0. && max(abs(hit.x),abs(hit.y))<4.)through+=tile*.82;
    float edge=pow(1.-abs(dot(n,I)),1.55);
    float caustic=pow(satur(dot(ray,normalize(vec3(.23,-1.,-.29)))),9.);
    float ring=pow(1.-abs(n.y),5.);
    color=ink*(.014+edge*.8+ring*.027+caustic*.29+through*.87);
    color+=env*(ink*.68+.066)*(.47+f*.8);
    color+=vec3(.74,.89,1.)*f*.41;
    #ifdef FROST
      float frost=fbm(vLocal.xz*42.+y*36.);
      color=color*.74+ink*diffuse*(.24+frost*.56);
    #endif
  #elif defined(GLOW)
    color=ink*(.215+.38*nv+2.*f+.36*n.y)+env*.086;
  #elif defined(METAL)
    color=ink*(diffuse*.31+env*.94+.033)+env*.056;
  #elif defined(OBSIDIAN)
    color=ink*diffuse+env*(.086+.41*f)+vec3(.07)*f;
  #else
    #ifdef WOOD
      float grain=fbm(vec2(vLocal.x*54.+vLocal.z*11.,y*9.));
      ink*=.68+.8*grain+.19*sin(grain*33.+vLocal.x*120.);
    #endif
    color=ink*diffuse*(.71+.34*satur(n.x+.33))+env*(.061+.34*f);
  #endif
  #if defined(MARBLE) || defined(NOIR) || defined(ICE)
    color*=.77;
  #endif
  color+=spec*uSun*.46;
  color*=.51+.49*smoothstep(.0,.16,y);
  // Raking key light across the carved surfaces and contact cavities.
  vec3 cameraKey=normalize(vec3(-.55,.47,.69));
  color*=.68+.36*smoothstep(-.45,.94,dot(n,cameraKey));
  // Dark recesses between the mouldings, brighter convex cuts.
  color*=.66+.34*smoothstep(-.78,.06,n.y);
  color=mix(color,metal*(.07+diffuse*.18+env*.78+spec*.74),vPart.g);
  color=mix(color,vec3(.009,.011,.025),vPart.b);
  #if defined(CITY) || defined(GLOW) || defined(ICE) || defined(NOIR)
    color=mix(color,ink*3.1+vec3(.155)+env*.5,vPart.r);
    color+=ink*(.34*exp(-abs(y-.114)*17.)+.25*f);
  #else
    color=mix(color,metal*(.44+env*1.4+diffuse*.55),vPart.r);
  #endif
  #if defined(NOIR) || defined(ICE)
    color*=.73;
  #endif
  #ifdef ROYAL
    float stripe=abs(fract(atan(vLocal.x,vLocal.z)*2.865)-.5);
    if(y>.175 && y<.37 && stripe<.18*sin((y-.175)*16.)){
      color=metal*(.19+env);
    }
  #endif
  color+=ink*(.09+f*1.6)*uLift;
  gl_FragColor=vec4(max(vec3(0.),color),1.);
}
