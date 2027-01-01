varying vec3 vPos,vN;
void main(){
  vec3 n=normalize(cross(dFdx(vPos),dFdy(vPos)));
  vec2 p=vPos.xz+vec2(.26,.44)*vPos.y;
  float noise=fbm(p*2.);
  float cut=fbm(p*8.);
  n=normalize(mix(n,normalize(vN)*sign(vN.y),.56)+vec3(noise-.5,cut-.5,noise-cut)*.39);
  vec3 sun=normalize(vec3(.7,.32,-1.));
  vec3 shadow=vec3(.038,.053,.081);
  float bright=satur(dot(n,sun)+.17*(noise-.46));
  float frost=smoothstep(.64,.96,n.y*.56+.23*noise+.016*(vPos.y+19.)+.24*cut);
  #ifdef ICE
    shadow=vec3(.037,.11,.23);
    frost=.6+.4*frost;
  #endif
  vec3 snow=vec3(.31,.41,.61)*(.4+.5*n.y)+bright*uSun*1.75;
  vec3 rock=shadow*(.42+.86*cut)+uSun*bright*(.066+.11*noise);
  vec3 c=mix(rock,snow,frost);
  vec3 view=normalize(vPos-cameraPosition);
  float scatter=pow(satur(dot(view,sun)),8.);
  float haze=smoothstep(6.,78.,length(cameraPosition-vPos))*.95;
  vec3 fog=mix(vec3(.075,.127,.24),uHorizon,.14)+uSun*scatter*.8;
  gl_FragColor=vec4(mix(c,fog,haze),1.);
}
