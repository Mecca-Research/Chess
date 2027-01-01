varying vec3 vRay;
float stars(vec3 d,float scale) {
  vec2 p=d.xy/(.32+abs(d.z))*scale;
  vec2 delta=fract(p)-.5;
  float pick=hash(floor(p));
  float brightness=pow(pick,28.);
  float r=dot(delta,delta);
  return brightness*(exp(-r*265.)*4.+.215*exp(-r*15.));
}

void main(){
  vec3 ray=normalize(vRay);
  float elev=abs(ray.y);
  float sun=satur(dot(ray,uSunDir));
  vec3 col=mix(uHorizon,uZenith,1.-exp(-elev*2.65));
  #if defined(SPACE) || defined(ICE) || defined(NOIR) || defined(CITY)
    vec2 uv=ray.xy/(.75+abs(ray.z));
    float dust=fbm(uv*4.+3.);
    #ifdef SPACE
      float b=fbm(uv*23.+dust*4.);
      float band=ray.y-.49*ray.x+.29+(.5-dust)*.42;
      float nebula=pow(b,2.)*exp(-abs(band)*3.6);
      col=vec3(.002,.004,.021)+vec3(.018,.026,.096)*dust;
      col+=mix(vec3(.035,.23,.7),vec3(.59,.09,.42),dust)*nebula*3.;
      col+=vec3(1.,.62,.31)*pow(b,4.)*exp(-sq(band)*130.)*3.;
      col+=vec3(.34,.50,.89)*stars(ray,270.)*(.9+nebula*6.);
      col+=stars(ray,62.)*vec3(.55,.91,1.);
    #elif defined(ICE)
      float curtain=ray.y+.36*ray.x+.7*(dust-.58);
      float wave=fbm(vec2(uv.x*110.,uv.y*1.25));
      col+=mix(vec3(.015,1.,.72),vec3(.44,.09,.82),dust)*exp(-abs(curtain-.37)*6.)*(.24+wave*wave);
      col+=stars(ray,165.)*.45;
    #elif defined(NOIR)
      col=vec3(.002+.14*sq(dust)*exp(-elev*5.)+.31*pow(dust,4.));
    #else
      col+=vec3(.27,.05,.38)*pow(dust,3.);
      col+=stars(ray,195.)*.12;
    #endif
  #elif defined(GLOW) || defined(MARBLE)
    col*=.18;
  #else
    // Sample successive slices through a sunlit cloud bank. Map lower
    // and upper hemispheres independently so clouds also sit below the deck.
    vec2 p=ray.xz/(.13+elev);
    float cloud=0.;
    vec3 radiance=vec3(0.);
    #ifdef SKY
      col=mix(vec3(.64,.29,.22),vec3(.025,.106,.32),smoothstep(.1,.8,elev));
      float shaft=pow(satur(dot(ray,normalize(vec3(.44,-.41,-1.)))),40.);
      vec2 stripe=vec2(ray.x+.52*ray.z,ray.y-.42*ray.z);
      float flare=n2(vec2(atan(stripe.y,stripe.x)*14.,2.));
      col+=uSun*shaft*(.42+flare*.75);
    #endif
    for(int i=0;i<5;i++){
      vec2 sampleP=p*(2.3+float(i)*.16)+vec2(14.67,7.19)+uTime*.004;
      float cover=fbm(sampleP);
      float n=fbm(sampleP*4.7+cover*2.);
      float a=smoothstep(.42,.74,cover*.65+n*.35)*.42;
      vec3 shadow=mix(vec3(.067,.088,.24),uHorizon*.35,.38);
      vec3 lit=shadow+uSun*(.14+(1.-smoothstep(.37,.63,cover))*1.28+sun*sun);
      radiance+=(1.-cloud)*a*lit;
      cloud+=a*(1.-cloud);
    }
    col=col*(1.-cloud)+radiance;
    col+=uSun*(pow(sun,18.)*.94+pow(sun,90.)*1.45+smoothstep(.998,.9987,sun)*9.);
  #endif
  gl_FragColor=vec4(col,1.);
}
