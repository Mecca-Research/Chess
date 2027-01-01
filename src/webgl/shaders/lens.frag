varying vec2 vUv;
uniform sampler2D uMap,uDepth,uWorld;
uniform float uBloom,uFocus,uFar,uNear,uAperture,uNoir;
uniform vec2 uSize;

vec3 film(vec3 c) {
  c*=.79;
  return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
}

vec3 sampleLens(float level) {
  vec4 front=textureLod(uMap,vUv,level);
  if(front.a>.999)return front.rgb;
  return front.rgb+(1.-front.a)*textureLod(uWorld,vUv,max(0.,level-.53)).rgb;
}

void main(){
  float z=texture2D(uDepth,vUv).r;
  float d=(uNear*uFar)/(uFar-z*(uFar-uNear));
  float coc=abs(1.-uFocus/d)*uAperture;
  float blur=clamp(log2(max(1.,coc*uSize.y/900.)),0.,5.);
  vec3 base=sampleLens(blur);
  vec3 glare=sampleLens(2.4)*.46+sampleLens(3.9)*.66+
    sampleLens(5.1)*.66+sampleLens(6.9)*.59;
  vec3 c=base+uBloom*max(vec3(0.),glare-.147)*.78;
  vec2 uv=vUv-.5;
  float vignette=1.-1.23*dot(uv,uv);
  c=film(c*vignette);
  c=mix(c,vec3(dot(c,vec3(.2126,.7152,.0722))),uNoir);
  vec3 outColor=pow(c,vec3(1./2.2));
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
  gl_FragColor=vec4(outColor+(grain-.5)*.009,1.);
}
