uniform samplerCube uEnv;
uniform sampler2D uStone,uVein,uShadow;
uniform sampler2D uMirror, uField,uPaint;
uniform vec2 uSize;
uniform vec3 uWhite, uBlack, uRail;
uniform float uMetal,uPolish,uGrit;
varying vec3 vPos, vN;
varying float vLayer;

float stripe(float p,float w){
  float a=max(fwidth(p)*.62,.0004);
  return 1.-smoothstep(w-a,w+a,abs(p));
}
float squareRadius(vec2 p){return max(abs(p.x),abs(p.y));}
float wood(vec2 q){
  q=vec2(q.x*.84,q.y*6.);
  float g=fbm(q*4.);
  return .78+g*.48+.074*sin(q.y*5.+g*17.)+.053*sin(q.y*18.+g*13.)+n2(q*95.)*.06;
}
void main(){
  vec3 I=normalize(vPos-cameraPosition);
  vec3 normal=normalize(vN);
  vec2 p=vPos.xz;
  float r=squareRadius(p),along=abs(p.x)>abs(p.y)?p.y:p.x;
  vec2 m=p*vec2(.125,-.125)+.5;
  vec2 coord=gl_FragCoord.xy/uSize;
  coord.y=1.-coord.y;
  float edge=1.-abs(dot(I,normal));
  float fresnel=pow(satur(edge),4.);
  float micro=n2(p*132.);
  vec3 c;
  vec3 neon=mix(uDark,uLight,smoothstep(-2.,2.,p.y));
  vec3 env=textureLod(uEnv,reflect(I,normal),1.33).rgb;
  vec3 spec=env+.21*pow(satur(dot(reflect(I,normal),vec3(0.,.6,.8))),4.);
  #if defined(CITY) || defined(GLOW)
    vec3 trim=neon;
    float luminous=1.;
  #else
    vec3 trim=mix(uRail,uLight,.45);
    float luminous=.27;
  #endif
  if(vLayer<.5){
    // Each tile is individually machined. Its chamfer catches the probe
    // while the top face samples the perspective-correct planar mirror.
    float even=mod(floor(p.x)+floor(p.y)+1.,2.);
    float a=squareRadius(fract(p)-.5);
    vec3 tile=mix(uBlack,uWhite,even);
    vec3 field=texture2D(uField,m).rgb;
    vec3 caustic=field.g*uLight+field.b*uDark;
    float occlusion=1.-field.r*.93;
    float grain=fbm(p*4.);
    float textureStrength=1.;
    vec2 sampleUv=(fract(p)*.41+vec2(hash(floor(p)),hash(floor(-p))));
    #ifdef ALPS
      sampleUv=p*.49;
    #endif
    #if defined(SPACE)
      vec3 grainMap=texture2D(uStone,sampleUv).rgb;
      textureStrength=wood(p+floor(p)*5.43)*(.24+grainMap.r*1.8);
      tile*=.81;
    #elif defined(MARBLE) || defined(ALPS) || defined(ROYAL) || defined(ICE)
      float drift=fbm(p*2.7+grain);
      float vein=abs(sin(p.x*2.5+p.y*4.+drift*8.+grain*1.2));
      float hair=exp(-vein*19.);
      tile=mix(tile,mix(uWhite,uBlack,even),hair*(.026+.17*even));
      textureStrength=.88+.23*grain;
      #ifdef ICE
        tile+=(vec3(.04,.11,.16)*hair);
      tile*=texture2D(uStone,sampleUv).g*1.12;
      #else
        vec3 stone=texture2D(uStone,sampleUv).rgb;
        vec3 veins=texture2D(uVein,sampleUv).rgb;
        tile=even>.5 ? tile*pow(stone,vec3(2.45)) : tile*.7+veins*veins*.63;
        #ifdef ALPS
          tile=mix(tile,mix(uBlack,uWhite,even),.58);
        #endif
      #endif
    #elif defined(CITY)
      textureStrength=.77+.4*grain;
      tile+=neon*.021*(stripe(a-.452,.004)+.68*stripe(a-.424,.004))*step(.2,min(abs(fract(p.x)-.5),abs(fract(p.y)-.5)));
    #endif
    vec2 offset=(texture2D(uNoise,p*.36).rg-.5)*(.0004+uGrit*.003);
    vec3 other=textureLod(uMirror,coord+offset,uGrit*3.1+grain*.51).rgb;
    vec3 reflection=mix(other,spec,smoothstep(.01,.54,1.-normal.y));
    float mirror=uPolish*(.75+.47*grain)*(1.-.33*even);
    c=tile*textureStrength*(.77+.32*micro)*(.6+.4*normal.y);
    #if defined(SKY) || defined(ROYAL)
      c*=.69;
      mirror*=.42;
    #endif
    c+=reflection*(mirror+.55*fresnel);
    c+=caustic*(.032+luminous*.103)*(.7+.55*grain);
    c+=trim*(.013+.22*luminous)*stripe(a-.498,.005);
    c+=spec*.34*(1.-normal.y);
    vec2 footprint=textureLod(uShadow,m,2.).rg;
    float penumbra=textureLod(uShadow,m,2.4+footprint.y*1.72).r;
    float castShadow=.52*penumbra+.22*footprint.r+.26*textureLod(uShadow,m,4.1).r;
    float shade=mix(.44,.21,luminous);
    c*=occlusion*(1.-shade*castShadow);
    vec4 ink=texture2D(uPaint,m);
    c=mix(c,ink.rgb*1.52,ink.a);
  }else{
    // The rail is continuous around the four corners. Highlights, ticks,
    // engraving and seams are defined in metres, independent of resolution.
    float y=vPos.y;
    float patina=fbm(p*18.+y);
    c=uRail*(.34+.28*patina+.06*micro);
    c+=(spec*.6+.16)*mix(vec3(.12),uRail+.13,uMetal);
    c+=spec*fresnel*.33;
    #ifdef SPACE
      c=uRail*wood(vec2(along,r+y))*(.61+normal.y*.3)+spec*.056;
    #endif
    #if !defined(CITY) && !defined(GLOW)
      c*=.62;
    #endif
    if(vLayer<1.5){
      float outside=stripe(r-4.289,.014)+stripe(r-4.345,.005);
      float inside=stripe(r-4.024,.009);
      float index=abs(fract(along+.5)-.5);
      bool file=abs(p.y)>abs(p.x);
      vec2 label=p-sign(p)*4.145;
      label=file?vec2(.5+p.x/8.8,.75-label.y/.48):vec2(.5+p.y/8.8,.25+label.x/.48);
      float digits=texture2D(uPaint,label).r;
      if(normal.y>.5){
        c+=trim*(outside*(.7+2.42*luminous)+inside*1.54);
        c+=trim*luminous*.38*exp(-abs(r-4.3)*28.);
        c*=1.-.51*stripe(r-4.255,.012);
        c+=trim*(.78+.7*luminous)*stripe(index,.014)*stripe(r-4.064,.026);
        c+=trim*stripe(r-4.307,.048)*stripe(abs(along)-4.23,.065);
        if(r>4.035 && r<4.26)c+=vec3(1.,1.,1.)*digits;
      }
    }else if(vLayer<2.5){
      float seam=stripe(y+.14,.02)+stripe(y+.325,.009);
      float joint=abs(fract(along*1.5)-.5);
      c*=.48+stripe(joint,.38)*.3;
      c+=trim*(.55+4.3*luminous)*seam;
      c+=trim*luminous*.61*exp(-abs(y+.13)*24.);
      c+=trim*stripe(joint,.015)*stripe(y+.236,.035);
    }else{
      c*=.5;
      float ring=length(p);
      float line=stripe(ring-6.37,.024)+.72*stripe(ring-6.32,.01)+stripe(ring-5.67,.015);
      float wave=fbm(p*8.);
      #if defined(CITY) || defined(GLOW)
        float angle=atan(p.y,p.x);
        float grate=stripe(fract(angle*196.)-.5,.26)*stripe(ring-6.03,.125);
        float joint=stripe(fract(angle*4.456)-.5,.007);
        c=uGround*(.77+.8*wave)+env*(.012+.061*wave*wave)+trim*.068*exp(-abs(r-4.37)*4.);
        c*=1.-.64*grate-.26*joint;
        c+=trim*(line*2.4+.65*stripe(ring-5.89,.006)+grate*.32*wave);
        c+=trim*.54*exp(-abs(ring-6.37)*18.);
      #elif defined(ICE)
        vec3 cracks=texture2D(uStone,p*.21).rgb;
        c=cracks*cracks*vec3(.42,.69,.88)*(.67+wave*.33)+spec*.068;
        c+=uLight*pow(cracks.r,4.)*.68;
      #elif defined(ALPS)
        vec3 stone=texture2D(uVein,p*.18).rgb;
        c=(uGround+stone*.25)*(.2+wave*.76)+spec*.074;
      #elif defined(SPACE)
        c=texture2D(uStone,vec2(along*.38,r*.56)).rgb*uRail*wood(vec2(along,r))*1.18;
        c+=spec*.058+trim*stripe(r-4.61,.014);
      #else
        float a=atan(p.y,p.x);
        float filigree=sin(a*44.+sin(ring*25.)*2.)*.075;
        float motif=stripe(ring-5.34-filigree,.014)+stripe(ring-5.34+filigree,.014);
        c=texture2D(uVein,p*.26).rgb*vec3(.22,.145,.19)+spec*.038;
        c+=trim*(line*.75+motif*.81+stripe(ring-5.18,.014)+stripe(ring-5.49,.009));
      #endif
      #if !defined(GLOW) && !defined(CITY)
        c*=smoothstep(4.13,4.92,r);
      #endif
    }
  }
  gl_FragColor=vec4(max(c,vec3(0.)),1.);
}
