uniform vec3 uLight, uDark, uZenith, uHorizon, uSun, uSunDir, uGround;
uniform float uTime, uHaze;
uniform sampler2D uNoise;
float sq(float x){return x*x;}
float satur(float x){return clamp(x,0.,1.);}
float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  p3 += dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float n2(vec2 p){ return texture2D(uNoise,(p+.5)/256.).r; }
float fbm(vec2 p){
  vec4 a = texture2D(uNoise,p/256.);
  return a.x*.5+texture2D(uNoise,p*.0087).y*.26+texture2D(uNoise,p*.0183).z*.16+texture2D(uNoise,p*.0373).w*.08;
}
vec3 mist(vec3 p,vec3 color){
  vec3 ray=p-cameraPosition;
  float len=length(ray);
  float h=max(0.,len-8.)*uHaze;
  float sun=satur(dot(ray/len,uSunDir));
  vec3 fog=mix(uGround,uHorizon,smoothstep(-1.,.02,ray.y/len)) + uSun*pow(sun,12.)*.46;
  return mix(color, fog, 1.-exp(-h));
}
