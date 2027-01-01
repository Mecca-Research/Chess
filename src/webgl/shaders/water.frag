varying vec3 vPos;
void main(){
  vec2 p=vPos.xz;
  vec3 d=normalize(vPos-cameraPosition);
  float n=fbm(p*vec2(1.7,15.)+uTime*.054);
  float sky=fbm(p*.153);
  float light=pow(satur(dot(reflect(d,vec3(0.,1.,0.)),uSunDir)),5.);
  vec3 c=mix(uGround,uHorizon,.19*sky+.19*light);
  c+=uSun*light*pow(n,4.)*4.;
  c*=.74+n*.31;
  #ifdef ICE
    float crack=abs(sin(1.42*p.x+.72*p.y+fbm(.61*p)*4.+.15*n));
    c+=uLight*(exp(-crack*37.)*.42+.34*sq(sky));
  #endif
  gl_FragColor=vec4(mist(vPos,c),1.);
}
