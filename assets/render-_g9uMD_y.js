import{n as rt,t as dt}from"./three-renderer-DfEBlbUq.js";import{n as A,r as un,t as i}from"./index-CONKV76o.js";import{$ as a,$n as o,A as s,An as c,At as l,B as u,Bn as d,Cn as f,Ct as p,D as m,Dt as h,E,Et as _,Fn as v,G,Gn as ee,H,In as te,J as ne,K as re,L as ie,Ln as ae,Mt as oe,N,Nn as se,On as S,Ot as C,Pn as w,Q as ce,R as le,Rn as ue,Rt as de,S as tn,St as tt,T as nt,Tt as e,V as it,Vn as at,W as ot,X as st,Z as ct,_t as lt,a as T,at as ut,bt as t,c as g,ct as D,d as en,dt as O,er as k,et,f as n,ft as j,g as nn,gt as M,h as rn,ht as x,i as an,ir as on,jn as P,jt as F,kt as sn,m as cn,n as I,nr as ln,nt as r,o as dn,ot as L,p as R,q as er,rt as z,s as B,st as tr,tt as nr,u as rr,ut as V,vn as ir,vt as ar,wt as b,xn as or,xt as sr,y as cr,yt as lr,z as ur,zn as dr}from"./three-core-C2CZ7n_B.js";var ei={city:{id:`city`,ivory:[`#00c4f8`,`crystal`],ebony:[`#ff1468`,`crystal`],lights:[`#00edff`,`#ff1269`],tiles:[`#406188`,`#081124`],rail:`#1c273c`,zenith:`#05071b`,horizon:`#38216f`,ground:`#0e1029`,sun:`#5785ff`,haze:.021,metallic:.87,mirror:.25,bloom:.15,grit:.12},marble:{id:`marble`,ivory:[`#ff9328`,`crystal`],ebony:[`#2457df`,`crystal`],lights:[`#ffb049`,`#437fff`],tiles:[`#fcf7eb`,`#171625`],rail:`#cb9245`,zenith:`#1a1421`,horizon:`#563630`,ground:`#0d0911`,sun:`#ffbd72`,haze:.019,metallic:.92,mirror:.23,bloom:.105,grit:.08},glow:{id:`glow`,ivory:[`#12ffbf`,`glow`],ebony:[`#fe142d`,`glow`],lights:[`#12ffbf`,`#ff1430`],tiles:[`#27454c`,`#010811`],rail:`#131717`,zenith:`#01020a`,horizon:`#041118`,ground:`#000105`,sun:`#40505a`,haze:.031,metallic:.95,mirror:.34,bloom:.235,grit:.03},ice:{id:`ice`,ivory:[`#c0f8ff`,`frost`],ebony:[`#154fce`,`crystal`],lights:[`#7df9ff`,`#5090ff`],tiles:[`#a6d5ea`,`#174777`],rail:`#4783b1`,zenith:`#020829`,horizon:`#327da2`,ground:`#223968`,sun:`#7ac6ff`,haze:.01,metallic:.38,mirror:.16,bloom:.1,grit:.44},alps:{id:`alps`,ivory:[`#fff1d2`,`ivory`],ebony:[`#243353`,`obsidian`],lights:[`#fdcf97`,`#9dbbff`],tiles:[`#c2aa91`,`#373442`],rail:`#91633a`,zenith:`#254473`,horizon:`#fca576`,ground:`#29354a`,sun:`#ffb17d`,haze:.012,metallic:.75,mirror:.15,bloom:.093,grit:.3},sky:{id:`sky`,ivory:[`#fff2de`,`ivory`],ebony:[`#294fae`,`metal`],lights:[`#ffdda7`,`#668bff`],tiles:[`#ffcda1`,`#2d4484`],rail:`#e7ae6c`,zenith:`#3379cd`,horizon:`#ffb390`,ground:`#5f5484`,sun:`#ffca7c`,haze:.006,metallic:.83,mirror:.18,bloom:.093,grit:.06},noir:{id:`noir`,ivory:[`#edf5ff`,`crystal`],ebony:[`#434550`,`obsidian`],lights:[`#ffffff`,`#98a1b2`],tiles:[`#dedeee`,`#080817`],rail:`#737686`,zenith:`#030511`,horizon:`#303243`,ground:`#0c0c16`,sun:`#ffffff`,haze:.032,metallic:.97,mirror:.34,bloom:.115,grit:.04},royal:{id:`royal`,ivory:[`#ffb946`,`metal`],ebony:[`#8330b5`,`metal`],lights:[`#ffc34e`,`#c452ff`],tiles:[`#e4b56b`,`#3e1748`],rail:`#daa551`,zenith:`#371e63`,horizon:`#f39073`,ground:`#331f44`,sun:`#ffaf4a`,haze:.015,metallic:.86,mirror:.17,bloom:.105,grit:.27},space:{id:`space`,ivory:[`#ffe0ae`,`ivory`],ebony:[`#592820`,`wood`],lights:[`#ffb77f`,`#9984fc`],tiles:[`#f3c187`,`#67331e`],rail:`#874223`,zenith:`#04071b`,horizon:`#282454`,ground:`#15152b`,sun:`#9cbdff`,haze:.002,metallic:.28,mirror:.097,bloom:.15,grit:.34}},U=`uniform vec3 uLight, uDark, uZenith, uHorizon, uSun, uSunDir, uGround;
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
`;function W(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296}var y=e=>({[e.id.toUpperCase()]:1});function ti(e,t=3){return new B(new Float32Array(e),t)}function ni(...e){let t=new Set;for(let n of e)n.traverse(e=>{if(e instanceof H&&e.dispose(),e.geometry&&t.add(e.geometry),e.material)for(let n of[e.material].flat())t.add(n)});t.forEach(e=>e.dispose())}new Int32Array(new Float64Array(1).buffer);function ri(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function ii(e){let t=new Map,n=new Map,r=e.clone();return ai(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function ai(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)ai(e.children[r],t.children[r],n)}var oi=class extends ut{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new di(e)}),this.register(function(e){return new ea(e)}),this.register(function(e){return new ta(e)}),this.register(function(e){return new ua(e)}),this.register(function(e){return new da(e)}),this.register(function(e){return new eo(e)}),this.register(function(e){return new ra(e)}),this.register(function(e){return new ia(e)}),this.register(function(e){return new aa(e)}),this.register(function(e){return new oa(e)}),this.register(function(e){return new ui(e)}),this.register(function(e){return new sa(e)}),this.register(function(e){return new na(e)}),this.register(function(e){return new la(e)}),this.register(function(e){return new ca(e)}),this.register(function(e){return new ci(e)}),this.register(function(e){return new to(e,q.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new to(e,q.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new no(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=L.extractUrlBase(e);a=L.resolveURL(t,this.path)}else a=L.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},c=new s(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType(`arraybuffer`),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===ro){try{a[q.KHR_BINARY_GLTF]=new oo(e)}catch(e){r&&r(e);return}i=JSON.parse(a[q.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new ic(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case q.KHR_MATERIALS_UNLIT:a[t]=new li;break;case q.KHR_DRACO_MESH_COMPRESSION:a[t]=new so(i,this.dracoLoader);break;case q.KHR_TEXTURE_TRANSFORM:a[t]=new co;break;case q.KHR_MESH_QUANTIZATION:a[t]=new lo;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function si(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function K(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var q={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},ci=class{constructor(e){this.parser=e,this.name=q.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new R(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],z);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new E(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new h(s),o.distance=c;break;case`spot`:o=new ae(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),X(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},li=class{constructor(){this.name=q.KHR_MATERIALS_UNLIT}getMaterialType(){return j}extendParams(e,t,n){let r=[];e.color=new R(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],z),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,S))}return Promise.all(r)}},ui=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=K(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},di=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return K(this.parser,e,this.name)===null?null:x}extendMaterialParams(e,t){let n=K(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new o(e,e)}return Promise.all(r)}},ea=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return K(this.parser,e,this.name)===null?null:x}extendMaterialParams(e,t){let n=K(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},ta=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_DISPERSION}getMaterialType(e){return K(this.parser,e,this.name)===null?null:x}extendMaterialParams(e,t){let n=K(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},na=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return K(this.parser,e,this.name)===null?null:x}extendMaterialParams(e,t){let n=K(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},ra=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_SHEEN}getMaterialType(e){return K(this.parser,e,this.name)===null?null:x}extendMaterialParams(e,t){let n=K(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new R(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],z)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,S)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},ia=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return K(this.parser,e,this.name)===null?null:x}extendMaterialParams(e,t){let n=K(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},aa=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_VOLUME}getMaterialType(e){return K(this.parser,e,this.name)===null?null:x}extendMaterialParams(e,t){let n=K(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new R().setRGB(i[0],i[1],i[2],z),Promise.all(r)}},oa=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_IOR}getMaterialType(e){return K(this.parser,e,this.name)===null?null:x}extendMaterialParams(e,t){let n=K(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},sa=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_SPECULAR}getMaterialType(e){return K(this.parser,e,this.name)===null?null:x}extendMaterialParams(e,t){let n=K(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new R().setRGB(i[0],i[1],i[2],z),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,S)),Promise.all(r)}},ca=class{constructor(e){this.parser=e,this.name=q.EXT_MATERIALS_BUMP}getMaterialType(e){return K(this.parser,e,this.name)===null?null:x}extendMaterialParams(e,t){let n=K(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},la=class{constructor(e){this.parser=e,this.name=q.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return K(this.parser,e,this.name)===null?null:x}extendMaterialParams(e,t){let n=K(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},ua=class{constructor(e){this.parser=e,this.name=q.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},da=class{constructor(e){this.parser=e,this.name=q.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},eo=class{constructor(e){this.parser=e,this.name=q.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},to=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},no=class{constructor(e){this.name=q.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==J.TRIANGLES&&e.mode!==J.TRIANGLE_STRIP&&e.mode!==J.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new V,n=new k,a=new F,s=new k(1,1,1),c=new H(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new it(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new g,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new it(t.array,t.itemSize,t.normalized))}tt.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},ro=`glTF`,io=12,ao={JSON:0x4e4f534a,BIN:5130562},oo=class{constructor(e){this.name=q.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,io),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ro)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-io,i=new DataView(e,io),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===ao.JSON){let r=new Uint8Array(e,io+a,t);this.content=n.decode(r)}else if(r===ao.BIN){let n=io+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},so=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=q.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=os[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=os[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=ns[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,z,n)})})}},co=class{constructor(){this.name=q.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},lo=class{constructor(){this.name=q.KHR_MESH_QUANTIZATION}},uo=class extends re{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,E=f-d,_=1-h,v=E-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+E*c}return i}},es=new F,ts=class extends uo{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return es.fromArray(i).normalize().toArray(i),i}},J={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ns={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},rs={9728:ar,9729:et,9984:t,9985:r,9986:lr,9987:nr},is={33071:n,33648:lt,10497:or},as={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},os={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Y={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},ss={CUBICSPLINE:void 0,LINEAR:ne,STEP:er},cs={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function ls(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new M({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function us(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function X(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function ds(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function ec(e){let t,n=e.extensions&&e.extensions[q.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+tc(n.attributes):e.indices+`:`+tc(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+tc(e.targets[n]);return t}function tc(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function nc(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var rc=new V,ic=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new si,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new dr(this.options.manager):new u(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new s(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return us(i,a,r),X(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[q.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(L.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=as[r.type],t=ns[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new B(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=as[r.type],o=ns[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new ot(f,u/s),t.cache.add(n,c)),p=new G(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new B(f,a,d);if(r.sparse!==void 0){let t=as.SCALAR,n=ns[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new B(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=rs[n.magFilter]||1006,t.minFilter=rs[n.minFilter]||1008,t.wrapS=is[n.wrapS]||1e3,t.wrapT=is[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new ue(e);t.needsUpdate=!0,n(t)}),t.load(L.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),X(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[q.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[q.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[q.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new sn,tr.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ct,tr.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return M}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,s={},c=i.extensions||{},l=[];if(c[q.KHR_MATERIALS_UNLIT]){let e=r[q.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),l.push(e.extendParams(s,i,t))}else{let n=i.pbrMetallicRoughness||{};if(s.color=new R(1,1,1),s.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;s.color.setRGB(e[0],e[1],e[2],z),s.opacity=e[3]}n.baseColorTexture!==void 0&&l.push(t.assignTexture(s,`map`,n.baseColorTexture,S)),s.metalness=n.metallicFactor===void 0?1:n.metallicFactor,s.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(s,`metalnessMap`,n.metallicRoughnessTexture)),l.push(t.assignTexture(s,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,s)})))}i.doubleSided===!0&&(s.side=2);let u=i.alphaMode||cs.OPAQUE;if(u===cs.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,u===cs.MASK&&(s.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==j&&(l.push(t.assignTexture(s,`normalMap`,i.normalTexture)),s.normalScale=new o(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;s.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==j&&(l.push(t.assignTexture(s,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==j){let e=i.emissiveFactor;s.emissive=new R().setRGB(e[0],e[1],e[2],z)}return i.emissiveTexture!==void 0&&a!==j&&l.push(t.assignTexture(s,`emissiveMap`,i.emissiveTexture,S)),Promise.all(l).then(function(){let n=new a(s);return i.name&&(n.name=i.name),X(n,i),t.associations.set(n,{materials:e}),i.extensions&&us(r,n,i),n})}createUniqueName(e){let t=l.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[q.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return ac(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=ec(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[q.KHR_DRACO_MESH_COMPRESSION]?i(o):ac(new g,o,t),o.mode===J.TRIANGLE_STRIP?e=e.then(e=>ri(e,1)):o.mode===J.TRIANGLE_FAN&&(e=e.then(e=>ri(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],o=i.primitives,s=[];for(let e=0,t=o.length;e<t;e++){let t=o[e].material===void 0?ls(this.cache):this.getDependency(`material`,o[e].material);s.push(t)}return s.push(t.loadGeometries(o)),Promise.all(s).then(async function(n){let s=n.slice(0,n.length-1),c=n[n.length-1],l=[];for(let n=0,u=c.length;n<u;n++){let u=c[n],d=o[n],f,p=s[n];if(d.mode===J.TRIANGLES||d.mode===J.TRIANGLE_STRIP||d.mode===J.TRIANGLE_FAN||d.mode===void 0){let e=i.isSkinnedMesh===!0,t=u.hasAttribute(`skinIndex`)&&u.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),f=e&&t?new w(u,p):new O(u,p),f.isSkinnedMesh===!0&&f.normalizeSkinWeights()}else if(d.mode===J.LINES)f=new a(u,p);else if(d.mode===J.LINE_STRIP)f=new st(u,p);else if(d.mode===J.LINE_LOOP)f=new ce(u,p);else if(d.mode===J.POINTS)f=new C(u,p);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+d.mode);Object.keys(f.geometry.morphAttributes).length>0&&ds(f,i),f.name=t.createUniqueName(i.name||`mesh_`+e),X(f,i),d.extensions&&us(r,f,d),t.assignFinalMaterial(f),l.push(f)}for(let n=0,r=l.length;n<r;n++)t.associations.set(l[n],{meshes:e,primitives:n});if(l.length===1)return i.extensions&&us(r,l[0],i),l[0];let u=new ie;i.extensions&&us(r,u,i),t.associations.set(u,{meshes:e});for(let e=0,t=l.length;e<t;e++)u.add(l[e]);return u})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new b(D.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new p(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),X(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new V;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new se(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new I(i,void 0,l);return X(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,rc)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new k().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new an:t.length>1?new ie:t.length===1?t[0]:new tt)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),X(o,i),i.extensions&&us(n,o,i),i.matrix!==void 0){let e=new V;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new ie;n.name&&(i.name=r.createUniqueName(n.name)),X(i,n),n.extensions&&us(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(ii(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof tr||e instanceof ue)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(Y[i.path]===Y.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),Y[i.path]){case Y.weights:c=sr;break;case Y.rotation:c=oe;break;case Y.translation:case Y.scale:c=ln;break;default:c=n.itemSize===1?sr:ln}let u=r.interpolation===void 0?ne:ss[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+Y[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=nc(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof oe?ts:uo)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ac(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=os[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return cn.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${cn.workingColorSpace}" not supported.`),X(e,t),function(e,t,n){let r=t.attributes,i=new T;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new k(t[0],t[1],t[2]),new k(a[0],a[1],a[2])),e.normalized){let t=nc(ns[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new k,t=new k;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=nc(ns[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new v;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var oc=(function(){var e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var n=WebAssembly.validate(e)?a(`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb`):a(`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb`),r,i=WebAssembly.instantiate(n,{}).then(function(e){(r=e.instance).exports.__wasm_call_ctors()});function a(e){for(var n=new Uint8Array(e.length),r=0;r<e.length;++r){var i=e.charCodeAt(r);n[r]=i>96?i-97:i>64?i-39:i+4}for(var a=0,r=0;r<e.length;++r)n[a++]=n[r]<60?t[n[r]]:(n[r]-60)*64+n[++r];return n.buffer.slice(0,a)}function o(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var s={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`,COLOR:`meshopt_decodeFilterColor`},c={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},l=[],u=0;function d(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function f(e){var t=e.data;self.ready.then(function(e){if(!t.id)return self.close();try{var n=new Uint8Array(t.count*t.size);o(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:i,supported:!0,useWorkers:function(e){(function(e){for(var t=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(n)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+f.name+`;`+o.toString()+f.toString(),r=new Blob([t],{type:`text/javascript`}),i=URL.createObjectURL(r),a=l.length;a<e;++a)l[a]=d(i);for(var a=e;a<l.length;++a)l[a].object.postMessage({});l.length=e,URL.revokeObjectURL(i)})(e)},decodeVertexBuffer:function(e,t,n,i,a){o(r,r.exports.meshopt_decodeVertexBuffer,e,t,n,i,r.exports[s[a]])},decodeIndexBuffer:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexBuffer,e,t,n,i)},decodeIndexSequence:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexSequence,e,t,n,i)},decodeGltfBuffer:function(e,t,n,i,a,l){o(r,r.exports[c[a]],e,t,n,i,r.exports[s[l]])},decodeGltfBufferAsync:function(e,t,n,a,d){return l.length>0?function(e,t,n,r,i){for(var a=l[0],o=1;o<l.length;++o)l[o].pending<a.pending&&(a=l[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=++u;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}(e,t,n,c[a],s[d]):i.then(function(){var i=new Uint8Array(e*t);return o(r,r.exports[c[a]],i,e,t,n,r.exports[s[d]]),i})}}})(),sc=`varying vec3 vPos, vNormal, vPart, vLocal;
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
`;function Z(e){return new k(e.charCodeAt(0)-100.5,0,4.5-Number(e[1]))}var cc=new e(new k(0,1,0)),lc=D.degToRad,uc=class{camera=new b(32,1,.067,520);mirror=new b;ray=new ir;aim=new k;explore=!1;tilt=11;turn=32;range=8;height=740;rect;bounds;layout(e,t){this.height=t,this.rect=e.getBoundingClientRect(),this.bounds=document.getElementById(`game`).getBoundingClientRect(),this.update()}update(){let{camera:e,aim:t,rect:n,bounds:r}=this;e.aspect=r.width/r.height;let i=0,a=0;if(this.explore){e.fov=34;let n=lc(this.tilt),r=lc(this.turn);e.position.setFromSphericalCoords(this.range,Math.PI/2-n,r).add(t),e.lookAt(t)}else{let o=lc(this.height===1e3?73:this.height>800?56:46),s=this.height===1e3?48:21;t.set(0,0,0),e.position.set(0,s*Math.sin(o),s*Math.cos(o)),e.lookAt(t),e.updateMatrixWorld();let c=[[4.39,-.4,4.39],[4.39,0,4.39],[4.39,.06,-4.39],[3.7,1.36,-3.55]].map(([t,n,r])=>{let i=new k(t,n,r).applyMatrix4(e.matrixWorldInverse);return i.multiplyScalar(-1/i.z)}),l=Math.max(...c.map(e=>e.y)),u=Math.min(...c.map(e=>e.y)),d=Math.max(...c.map(e=>e.x)),f=Math.min(n.width/(d*2),n.height/(l-u))*.995;e.fov=D.radToDeg(2*Math.atan(r.height/(2*f))),i=1-2*(n.left-r.left+n.width/2)/r.width,a=2*(n.top-r.top+n.height/2)/r.height-1+(l+u)*f/r.height}e.updateProjectionMatrix(),e.projectionMatrix.elements[8]=i,e.projectionMatrix.elements[9]=a,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld(),this.mirror.copy(e),this.mirror.position.y*=-1,this.mirror.lookAt(t.x,-t.y,t.z),this.mirror.projectionMatrix.elements[9]=-a,this.mirror.projectionMatrixInverse.copy(this.mirror.projectionMatrix).invert(),this.mirror.updateMatrixWorld()}project(e){let{bounds:t,rect:n}=this;return e.project(this.camera),{x:((e.x+1)*.5*t.width+t.left-n.left)*1e3/n.width,y:((1-e.y)*.5*t.height+t.top-n.top)*this.height/n.height}}square(e){return[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].map(([t,n])=>this.project(Z(e).add(new k(t,0,n))))}point(e){let{bounds:t,rect:n}=this,r=(e.x/1e3*n.width+n.left-t.left)/t.width,i=(e.y/this.height*n.height+n.top-t.top)/t.height;return this.ray.setFromCamera(new o(r*2-1,1-i*2),this.camera),this.ray.ray.intersectPlane(cc,new k)}};async function dc(){let e=await new oi().setMeshoptDecoder(oc).loadAsync(`./models/neon.glb`);e.scene.updateMatrixWorld(!0);let t={};for(let n of Object.keys(A))if(e.scene.getObjectByName(A[n])?.traverse(e=>{if(!(e instanceof O))return;let r=new g;for(let t of[`position`,`normal`,`color`]){let n=e.geometry.getAttribute(t),i=new B(new Float32Array(n.count*3),3);for(let e=0;e<n.count;e++)i.setXYZ(e,n.getX(e),n.getY(e),n.getZ(e));r.setAttribute(t,i)}r.setIndex(e.geometry.index),r.applyMatrix4(e.matrixWorld),t[n]=r}),!t[n])throw Error(`Missing model `+n);return t}function el({s:e,u:t},n,r){let i=new c,a=new Map,o=[],s={w:e.ivory,b:e.ebony};return{scene:i,pool:o,dispose(){a.forEach(e=>e.dispose())},pose(c,l,u){let d=0,f=l.motion?.move,p=l.motion?.progress??1,m=p*p*(3-2*p);function h(c,h,E,_=0){let v=Z(c),G=l.selected===c&&!u.explore;f?.to===c&&!_?(v.lerp(Z(f.from),1-m),v.y=Math.sin(m*Math.PI)*(f.piece===`n`?.84:.19),f.promotion&&p<.75&&(h=`p`)):f?.piece===`k`&&E===f.color&&h===`r`&&c[1]===f.to[1]&&(f.isKingsideCastle()&&c[0]===`f`&&(v.x+=2*(1-m)),f.isQueensideCastle()&&c[0]===`d`&&(v.x-=3*(1-m))),G&&(l.drag&&v.copy(u.point(l.drag)),v.y=l.drag?.34:.14);let ee=function(n,i){let o=n+i,[c,l]=s[n];return a.has(o)||a.set(o,new P({defines:{...y(e),[l.toUpperCase()]:1},uniforms:{...t,uEnv:{value:r},uInk:{value:new R(c)},uLift:{value:0},uLoss:{value:0}},vertexColors:!0,vertexShader:`varying vec3 vPos,vNormal,vPart,vLocal;
        void main(){
          vPos=(modelMatrix*vec4(position,1.)).xyz;
          vNormal=mat3(modelMatrix)*(normal/vec3(dot(modelMatrix[0].xyz,modelMatrix[0].xyz),dot(modelMatrix[1].xyz,modelMatrix[1].xyz),dot(modelMatrix[2].xyz,modelMatrix[2].xyz)));
          vPart=color.rgb;
          vLocal=position;
          gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
        }`,fragmentShader:U+sc})),a.get(o)}(E,_?`capture`:G?`selected`:``);ee.uniforms.uLift.value=+!!G,ee.uniforms.uLoss.value=_;let H=o[d++];H||(H=new O(n[h],ee),i.add(H),o.push(H)),H.material=ee,H.geometry=n[h],H.userData.square=c,H.userData.side=E,H.rotation.y=h===`n`?(c[0]<`e`?.32:Math.PI-.32)*(E===`b`?1:-1):0,H.position.copy(v),H.scale.set(1,(u.explore?1:.82)*(1-_*.58),1),H.visible=!0}for(let e of c.chess.board().flat())e&&h(e.square,e.type,e.color);f?.captured&&p<.79&&h(f.isEnPassant()?f.to[0]+f.from[1]:f.to,f.captured,f.color===`w`?`b`:`w`,Math.max(.001,p/.79));for(let e=d;e<o.length;e++)o[e].visible=!1}}}var tl=new k(0,1,0),nl=class{batches=new Map;scene=new c;materials=[new M({roughness:.38,metalness:.34}),new j];constructor({s:e,u:t}){let n=new E(t.uSun.value,3.2);n.position.copy(t.uSunDir.value).multiplyScalar(20),n.position.y=18,this.scene.add(n,new ur(e.sun,e.horizon,1.15))}add(e,t,n,r,i,a,o,s,c,l,u=0,d=tl){let f=e+t,p=this.batches.get(f);p||(p={geo:n(),mat:this.materials[Number(t)],poses:[],colors:[]},this.batches.set(f,p)),p.poses.push(new V().compose(new k(i,a,o),new F().setFromAxisAngle(d,u),new k(s,c,l))),p.colors.push(new R(r))}box(e,t,n,r,i,a,o,s=!1,c=0){this.add(`box`,s,()=>new dn,o,e,t,n,r,i,a,c)}pillar(e,t,n,r,i,a,o=!1,s=1,c=0){this.add(`column`+s,o,()=>new cr(s,1,1,16),a,e,t,n,r,i,r,c,new k(0,0,1))}finish(){for(let{geo:e,mat:t,poses:n,colors:r}of this.batches.values()){let i=new H(e,t,n.length);n.forEach((e,t)=>{i.setMatrixAt(t,e),i.setColorAt(t,r[t])}),this.scene.add(i)}return this.batches.clear(),this.scene}},rl=`varying vec3 vPos, vLocal, vN, vSize;
varying vec4 vInk;

void main(){
  vec3 ray=vPos-cameraPosition;
  float d=length(ray);
  float seed=vInk.a;
  vec3 ink=vInk.rgb;
  float facing=abs(vN.z);
  vec2 coord=vec2(mix(vLocal.z,vLocal.x,facing),vLocal.y);
  vec2 span=vec2(mix(vSize.z,vSize.x,facing),vSize.y);
  vec2 meter=coord*span;
  float k=0.72+fract(seed*19.)*.8;
  vec2 facade=meter*vec2(2.45,1.86)*k;
  vec2 pix=max(fwidth(facade),vec2(.009));
  vec2 ij=floor(facade);
  vec2 uv=fract(facade);
  vec4 dice=texture2D(uNoise,(ij+floor(seed*163.)+.5)/256.);
  float floorLight=hash(vec2(ij.y,seed));
  float district=hash(floor(ij/vec2(4,8))+seed);
  float lit=smoothstep(.50,.65,.49*dice.r+.30*floorLight+.21*district);
  vec2 mask=smoothstep(vec2(.065,.21)-pix*.45,vec2(.07,.24)+pix*.42,min(uv,1.-uv));
  float pane=mask.x*mask.y;
  vec3 windows=mix(mix(vec3(.17,.34,.87),vec3(.7,.96,1.0),dice.b),ink,.47);
  if(dice.a>.9)windows=vec3(.99,.49,.24);
  float bright=.16+2.85*pow(dice.g,4.);
  float haze=exp(-max(d-9.,0.)*.028);
  vec3 color=vec3(.007,.012,.036)*(.5+facing) + ink*.018;
  color+=ink*pow(.5+.5*sin(coord.x*110.+seed*31.),4.)*.018;
  color+=vec3(.026,.053,.15)*satur(vN.x*sign(-vPos.x))*.53;
  color+=windows*pane*(lit*bright+.018)*(.68+.32*cos(6.28*uv.y))*haze;
  float side=min(meter.x,span.x-meter.x);
  float vertical=abs(meter.x-span.x*fract(.17+seed*1.6));
  float edge=mix(side,vertical,step(.56,seed));
  float strips=step(.26,fract(seed*7.8));
  float g=max(.026,fwidth(meter.x)*.55);
  float ruler=abs(fract(meter.y*.233+seed)-.5)*4.29;
  float w=fract(seed*12.)*.067+.023;
  float rail=1.-smoothstep(w-g,w+g,edge);
  float line=rail*strips*mix(1.,smoothstep(.12,.19,ruler),step(.5,seed));
  float top=span.y-meter.y;
  line+=1.-smoothstep(.05,.11,abs(top-.26));
  line+=.6*(1.-smoothstep(.015,.07,ruler))*step(.77,fract(seed*12.23));
  color+=ink*(line*4.8+strips*.85*exp(-edge*2.8))*haze;
  color+=.25*vec3(.2,.58,1.)*pow(1.-abs(dot(vN,normalize(ray))),4.);
  if(abs(vN.y)>.5)color=vec3(.012,.026,.067)*(1.+dice.r);
  vec3 fog=mix(vec3(.006,.028,.094),vec3(.058,.01,.083),smoothstep(-.65,.65,ray.x/d));
  float banks=fbm(vPos.xz*.087+vPos.y*.03+uTime*.015);
  fog+=vec3(.046,.044,.104)*banks*banks;
  float a=1.-exp(-.017*max(0.,d-18.)-max(-vPos.y-7.,0.)*.012);
  gl_FragColor=vec4(mix(color,fog,a)*.67,1.);
}
`;function il(e,t){let n=document.createElement(`canvas`);n.width=256,n.height=1024;let r=n.getContext(`2d`);r.fillStyle=`black`,r.fillRect(0,0,256,1024),r.strokeStyle=r.fillStyle=`white`,r.lineWidth=6,r.strokeRect(12,12,232,1e3),r.lineWidth=2,r.strokeRect(23,23,210,978),r.font=`bold 148px sans-serif`,r.textAlign=`center`;let i=r.measureText(`未`).width!==r.measureText(`￿`).width;Array.from(i&&e===`NEON`?`未来都市`:e).forEach((e,t)=>r.fillText(e,128,200+t*207,192));for(let e=0;e<18;e++)r.fillRect(42+e*10,922,1+e*7%9,48);let a=new rr(n);return{sign:new O(new _(1,4),new P({uniforms:{uMap:{value:a},uColor:{value:t}},vertexShader:`varying vec2 vUv;
    void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform vec3 uColor;uniform sampler2D uMap;varying vec2 vUv;
    void main(){float a=texture2D(uMap,vUv).r;
    float blur=texture2D(uMap,vUv,3.).r;
    gl_FragColor=vec4(vec3(.007,.008,.03)+uColor*(.035+3.*a+1.4*blur)*(.84+.16*sin(vUv.y*540.)),1.);}`})),tex:a}}var al=`varying vec3 vPos,vN;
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
`,ol=`varying vec3 vPos;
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
`,sl=`varying vec3 vPos,vN;
 void main(){vPos=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;function cl(e,t){let{s:n,u:r}=t,i=W(843),a=function(){let e=W(9864),t=Float32Array.from({length:65536},()=>e());function n(e,n){let r=Math.floor(e),i=Math.floor(n),a=(e,n)=>t[(e&255)+((n&255)<<8)],o=e-r,s=n-i;return(a(r,i)*(1-o)+a(r+1,i)*o)*(1-s)+(a(r,i+1)*(1-o)+a(r+1,i+1)*o)*s}return(e,t)=>{let r=Math.hypot(e,t),i=0,a=.091,o=1;for(let r=0;r<6;r++)i+=o*(.44-Math.abs(n(e*a+1.9,t*a+2.5)-.51)),a*=2.07,o*=.51;let s=.48+.52*Math.min(1,Math.abs(e+t*.27)/(Math.max(.1,r)*.53)),c=Math.sin(r*.21-2),l=s*(.35+i+.31*c);return-24+Math.max(0,r-8)*.47+l*(8+r*.42)-Math.max(0,1-Math.abs(e)/14)*6}}(),o=[],s=[];for(let e=0;e<=246;e++)for(let t=0;t<=246;t++){let n=o.length/3,r=(t-123+(i()-.5)*.29)*.46,c=(e-123+(i()-.5)*.29)*.46;o.push(r,a(r,c),c),t&&e&&s.push(n,n-1,n-246-1,n-1,n-246-2,n-246-1)}let c=new g;c.setAttribute(`position`,ti(o)),c.setIndex(s),c.computeVertexNormals(),e.scene.add(new O(c,new P({defines:y(n),uniforms:r,side:2,vertexShader:sl,fragmentShader:U+al})));let l=n.id===`ice`?-9.6:-11.7,u=new _(170,170).rotateX(-Math.PI/2).translate(0,l,0);if(e.scene.add(new O(u,new P({defines:y(n),uniforms:r,vertexShader:sl,fragmentShader:U+ol}))),n.id!==`alps`)return;let d=new H(new rn(1,1,9,4),new P({uniforms:r,vertexColors:!1,vertexShader:`varying vec3 vPos,vTint;
    void main(){vec3 local=position;local.xz*=.69+.36*fract(dot(local,vec3(7.6,8.7,5.43)));vPos=(instanceMatrix*vec4(local,1.)).xyz;
    vTint=instanceColor*(.45+.55*max(dot(normal,vec3(.77,.56,-.4)),0.));
    gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);}`,fragmentShader:U+`varying vec3 vPos,vTint;
    void main(){gl_FragColor=vec4(mist(vPos,vTint),1.);}`}),4500),f=0;for(let e=0;e<3600&&f<4500;e++){let e=(i()-.5)*64,t=(i()-.5)*64,n=a(e,t);if(n<-11.7||n>-4.5)continue;let r=.45+i()*1.22;for(let a=0;a<3;a++){let o=r*(.19-.034*a);d.setMatrixAt(f,new V().makeScale(o,r*.68,o).setPosition(e,n+r*(.27+a*.21),t)),d.setColorAt(f++,new R(`#132d39`).multiplyScalar(.45+i()*.94))}}d.count=f,e.scene.add(d)}function ll(e,{s:t,u:n}){let r=W(432),i=[],a=t.id===`ice`;for(let e=0;e<26;e++){let t=e*Math.PI/13,n=8+r()*11,o=n*Math.sin(t),s=n*Math.cos(t),c=a?-10:-8.2,l=2+r()*10;for(let e=0;e<12;e++){let t=l*(e?.13+r()*.59:1.3),n=t*(.05+r()*.13),a=new F().setFromEuler(new m((r()-.5)*1.14,r()*2,(r()-.5)*.78)),u=new k(o+(r()-.5)*4,c-1,s+(r()-.5)*4);function d(e,r){let i=e*Math.PI/3,o=new k(n*Math.cos(i),r?t*.77+.14*t*Math.sin(i):0,n*Math.sin(i));return r===2&&o.set(n*.36,t,0),o.applyQuaternion(a).add(u).toArray()}for(let e=0;e<6;e++){let t=d(e,0),n=d(e+1,0),r=d(e+1,1),a=d(e,1),o=d(e,2);i.push(...t,...r,...n,...t,...a,...r,...a,...o,...r)}}}let o=new g;o.setAttribute(`position`,ti(i)),e.scene.add(new O(o,new P({defines:y(t),uniforms:n,side:2,vertexShader:sl,fragmentShader:U+`
    varying vec3 vPos;
    void main(){
      vec3 n=normalize(cross(dFdx(vPos),dFdy(vPos)));
      vec3 ray=normalize(vPos-cameraPosition);
      vec3 r=reflect(ray,n);
      float cut=pow(1.-abs(dot(n,ray)),3.);
      float gleam=pow(abs(dot(r,normalize(vec3(.82,.38,-1.)))),9.);
      float cloud=fbm(vPos.xz*2.4+vPos.y*.77);
      vec3 c=mix(uGround,uLight,(.45+.41*n.y)*(.07+.21*cloud));
      c+=uLight*(gleam*.83+cut*.61+pow(satur(r.y),8.)*.35);
      #ifdef ICE
        c+=vec3(.014,.085,.19)+uLight*.16*cloud;
      #else
        c*=.35;
      #endif
      gl_FragColor=vec4(mist(vPos,c),1.);
    }`})))}var ul=`varying vec3 vN,vPos,vLocal;
void main(){
  vN=mat3(modelMatrix)*normal;
  vLocal=position;
  vPos=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
}`;function dl(e,{u:t}){let n=[];function r(r,i,a,o){let s=new ie;s.position.copy(r),s.scale.setScalar(i),s.rotation.set(a?.32:-.35,.45,a?-.37:.36),n.push(s);let c={...t,base:{value:new R(a?`#577cff`:`#d5693e`)},ice:{value:new R(a?`#9df1ff`:`#ffe3a5`)}},l=new te(1,96,64);s.add(new O(l,new P({uniforms:c,vertexShader:ul,fragmentShader:U+`varying vec3 vN,vPos,vLocal;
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
      }`})));let u=new O(l,new P({transparent:!0,blending:2,depthWrite:!1,side:1,uniforms:c,vertexShader:ul,fragmentShader:U+`varying vec3 vN,vPos;uniform vec3 base;
      void main(){float a=abs(dot(normalize(vN),normalize(vPos-cameraPosition)));
        gl_FragColor=vec4(base,.91*smoothstep(.16,.38,a));}`}));if(u.scale.setScalar(1.081),s.add(u),o){let e=new O(new f(1.19,2.12,180),new P({uniforms:c,vertexShader:ul,transparent:!0,depthWrite:!1,side:2,fragmentShader:U+`varying vec3 vLocal;
        void main(){float r=length(vLocal);
          float band=n2(vec2(r*167.,13.6));
          vec3 col=mix(vec3(.24,.23,.63),vec3(.92,.64,.47),band);
          float density=(.17+.41*band)*smoothstep(1.19,1.4,r)*(1.-smoothstep(1.64,2.12,r));
          if(abs(r-1.65)<.034 || abs(r-1.42)<.014)density*=.12;
          gl_FragColor=vec4(col,density);
        }`}));e.rotation.x=-Math.PI/2,s.add(e)}e.scene.add(s)}return r(new k(-30,-23,-34),17,!0,!0),r(new k(19,-11,-15),5,!1,!1),r(new k(-10,5,-40),12,!0,!0),r(new k(36,3,7),9,!1,!0),e=>{for(let t of n)t.rotation.y=.45+e*.018}}function eu(e,{u:t}){let n=W(1723),r=new te(1,24,16),i=new P({uniforms:t,vertexShader:ul,transparent:!0,depthWrite:!1,fragmentShader:U+`varying vec3 vLocal,vPos;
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
    }`});for(let t=0;t<28;t++){let a=t*2.4,o=13+n()*26,s=new O(r,i);s.position.set(Math.sin(a)*o,-5-n()*o*.72,Math.cos(a)*o),s.scale.set(1,.55,1).multiplyScalar(4+n()*6),e.scene.add(s)}}function tu(e,{s:t,u:n}){let r=W(117),i=[],a=t.id===`city`?2400:t.id===`ice`?1450:490;for(let e=0;e<a;e++){let e=r()*Math.PI*2,t=6+r()*16;i.push(t*Math.sin(e),r()*25-12,t*Math.cos(e))}let o=new g;o.setAttribute(`position`,ti(i));let s=new C(o,new P({blending:2,depthWrite:!1,transparent:!0,uniforms:n,defines:y(t),vertexShader:U+`varying vec3 vTint;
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
    }`,fragmentShader:`varying vec3 vTint;
    void main(){
      vec2 p=gl_PointCoord-.5;
      #ifdef CITY
        p.x=(p.x+.15*p.y)*6.;
        float a=.38*exp(-12.*dot(p,p));
      #else
        float a=exp(-14.*dot(p,p));
      #endif
      gl_FragColor=vec4(vTint*a,1.);
    }`}));s.frustumCulled=!1,s.renderOrder=40,e.add(s)}var Q=`#cd853a`,nu=`#45405b`;function ru(e,t,n,r,i,a=Math.PI/2,o=0){let s=new O(new d(n,r,10,156),new j({color:i}));return s.position.set(0,t,o),s.rotation.x=a,e.scene.add(s),s}function iu(e,{s:t,u:n}){let r=t.id===`noir`,{scene:i}=e,a=W(33),o=[n.uLight.value.clone(),n.uDark.value.clone()],s=[];i.fog=new N(r?`#272737`:`#000207`,.023);for(let t=0;t<6;t++){let n=7.72+t*2.08,i=o[t%2].clone().multiplyScalar(r?.7:2.45),a=r?-10.8:-3-t*2.24,c=ru(e,a,n,.043,i);if(!r){c.rotation.z=t*.67,s.push(c),ru(e,a-.24,n,.011,i);for(let t=0;t<96;t++){let r=t*Math.PI/48;e.box(n*Math.sin(r),a-.59,n*Math.cos(r),.063,t%8?.094:.58,.08,i,!0,r)}}}if(r){for(let t=0;t<210;t++){let t=9+a()*35,n=a()*Math.PI*2,r=new R(.56,.58,.71).multiplyScalar(a()*.49);e.pillar(t*Math.cos(n),-11,t*Math.sin(n),.014,5+a()*32,r,!0)}let t=new O(new _(170,170),new P({uniforms:n,side:2,vertexShader:`varying vec3 vPos;void main(){vPos=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);}`,fragmentShader:U+`varying vec3 vPos;
      void main(){
        vec2 p=vPos.xz;
        float n=fbm(p*.27+uTime*.033);
        float w=fbm(p*1.4+n*4.);
        vec3 col=vec3(.004+.75*pow(n*w,2.)+.19*pow(w,3.));
        gl_FragColor=vec4(col,1.);
      }`}));t.rotation.x=-Math.PI/2,t.position.y=-8.3,i.add(t)}else{for(let t=0;t<5;t++){let n=ru(e,0,9+t*2.15,.047,o[t%2].clone().multiplyScalar(3),.27,-16-t*4);n.rotation.y=.26}for(let t=0;t<135;t++){let n=a()*Math.PI*2,r=10+a()*20,i=o[t%2].clone().multiplyScalar(.04+a()*.63);e.pillar(r*Math.sin(n),-26,r*Math.cos(n),.022,a()*34+9,i,!0)}}return e=>s.forEach((t,n)=>{t.rotation.x=1.5+.2*Math.sin(e*.33+n*.8)})}function au(e,{u:t}){let n=W(877);e.scene.fog=new N(`#251829`,.022);let r=new R(3.6,1.64,.49),i=`#232131`,a=new R(.75,.39,.11);for(let o=0;o<18;o++){let s=o*Math.PI/9+.16,c=14*Math.sin(s),l=14*Math.cos(s);e.pillar(c,0,l,.68,25,i);for(let t=0;t<12;t++){let n=t*Math.PI/6,r=c+Math.cos(n)*.69,i=l+Math.sin(n)*.69;e.pillar(r,0,i,.055,22,t%4?Q:a,t%4==0)}for(let t of[-10,-4,6,10]){e.pillar(c,t,l,.97,.62,Q);for(let n of[-.37,.37])e.pillar(c,t+n,l,1.08,.088,r,!0)}let u=s+Math.PI/18,d=Math.sin(u)*12,f=Math.cos(u)*12,p=o%3==0?2:-4-n()*2;e.pillar(d,5+p*.5,f,.034,10-p,a,!0),e.pillar(d,p,f,1.24,.11,Q),e.pillar(d,p-.1,f,1.23,.096,r,!0);for(let i=0;i<34;i++){let a=i*2.4,o=.18+n()*.97,s=.24+2.5*(1-o*.56)*n(),c=r.clone().multiplyScalar(.075+n()**2*1.24);i%5==0&&c.copy(t.uDark.value).multiplyScalar(1.8),e.pillar(d+Math.cos(a)*o,p-.13-s*.5,f+Math.sin(a)*o,.056,s,c,!0,.21)}for(let t=0;t<12;t++){let i=(t-5.5)*.028,a=2+Math.cos(i*10)*4,o=r.clone().multiplyScalar(.034+n()*.16);e.box(Math.sin(u+i)*19.6,-6+a*.5,Math.cos(u+i)*19.6,.44,12+a,.17,o,!0,u+i)}e.box(22*Math.sin(s),.4,22*Math.cos(s),7.78,42,.5,i,!1,s)}for(let t of[-9.2,-2.6,8])for(let n of[13.6,14.2,18])ru(e,t,n,.084,a);e.pillar(0,-12,0,26,.41,i);for(let t=0;t<9;t++)ru(e,-11.78,4.25+1.6*t,.051,a)}function ou(e,t){e.scene.fog=new N(`#814b69`,.019);let n=W(248),r=new R(4,1.26,.24);function i(i,a,o,s,c=!1){let l=a+36;e.pillar(i,a-l*.5,o,s,l,nu);for(let[t,n]of[[0,1.16],[-.32,1.12],[-.72,1.04],[-4,1.03],[-9,1.04]])e.pillar(i,a+t*s,o,n*s,.19*s,Q);let u=3.28*s;e.pillar(i,a+u*.5,o,1.22*s,u,`#342248`,!1,.048),e.pillar(i,a+u-.28*s,o,.18*s,.81*s,Q,!1,.048),e.pillar(i,a+u+.44*s,o,.042*s,1.45*s,Q),c&&function(e,t,n,r){let i=new O(new _(1.35,1.89,14,8),new P({uniforms:t.u,side:2,vertexShader:U+`varying vec2 vUv;
      void main(){vUv=uv;
        vec3 p=position;
        p.z+=.17*uv.x*sin(uv.x*7.+uTime*3.+uv.y*.8);
        p.y-=.18*uv.x;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`varying vec2 vUv;
      void main(){
        vec2 p=abs(vUv-.5);
        if(vUv.y<.21*p.x)discard;
        float crest=abs(p.x+.68*p.y-.24);
        float trim=min(abs(p.x-.43),abs(p.y-.426));
        vec3 c=vec3(.22,.014,.17)*(.86+.14*sin(vUv.x*9.));
        if(crest<.03 || trim<.013)c=vec3(1.,.54,.08);
        gl_FragColor=vec4(c,1.);
      }`}));i.scale.setScalar(r),i.position.copy(n),i.position.x+=r*.682,e.scene.add(i)}(e,t,new k(i,a+u+.6*s,o),s*.53);for(let t=0;t<13;t++){let c=t*Math.PI*2/13,l=Math.sin(c)*s,u=Math.cos(c)*s;e.box(i+1.13*l,a+.18*s,o+1.13*u,.23*s,.46*s,.27*s,nu,!1,c);for(let t=0;t<5;t++){if(n()>.7)continue;let d=a-(1.8+t*2.42)*s;e.box(i+l,d,o+u,.149*s,1.07*s,.072*s,r,!0,c)}}}for(let e=0;e<37;e++){let t=e*2.4,r=20+n()*24;i(r*Math.cos(t),-11+n()*24,r*Math.sin(t),.85+n()*1.6)}for(let t of[-1,1]){i(t*10.2,-4,-5.6,1.41,!0),i(t*13.3,4,-12.9,1.59,!0),i(t*6.01,-8.72,-12.72,1.35,!0);for(let e=0;e<7;e++)i(t*(9+e*3.1),-2+n()*5,-17+e*2,.62+n()*.48);for(let n=0;n<28;n++){let i=t*(3+n*.61);e.box(i,-12,-14,.65,10,1.36,nu),e.box(i,-6.85,-14,.39,.67,1.24,Q),e.box(i,-7.58,-13.26,.63,.17,.18,r,!0)}}i(0,-1.5,-23.5,2.66,!0);for(let t=0;t<58;t++){let n=t*Math.PI/29,i=Math.sin(n)*8.4,a=Math.cos(n)*8.4;e.box(i,-3.3,a,.77,.26,.58,Q,!1,n),e.pillar(i,-6.1,a,.16,5.6,Q),e.pillar(i,-3.02,a,.17,.25,r,!0)}}var su=`varying vec3 vRay;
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
`,cu=new k;function $(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;cu.copy(t),cu[r]=0,cu.normalize();let l=.5*o/(o+s),u=1-cu.angleTo(e)/c;return Math.sign(cu[n])===1?u*l:s/(o+s)+l+l*(1-u)}var lu=class e extends dn{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new k,c=new k,l=new k(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new k,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=$(m,c,`z`,`y`,i,n),f[a+1]=1-$(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-$(m,c,`z`,`y`,i,n),f[a+1]=1-$(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-$(m,c,`x`,`z`,i,e),f[a+1]=$(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-$(m,c,`x`,`z`,i,e),f[a+1]=1-$(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-$(m,c,`x`,`y`,i,e),f[a+1]=1-$(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=$(m,c,`x`,`y`,i,e),f[a+1]=1-$(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},uu=`uniform samplerCube uEnv;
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
`;function du(e,t=e){let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`),i=new rr(n);return i.anisotropy=2,{ctx:r,texture:i}}function ed({s:e,u:t},n,r,i,a,o){let s=new c,l=du(1024),u=du(768),d=du(2048,128),f={...t,uEnv:{value:n},uMirror:{value:r},uField:{value:u.texture},uShadow:{value:o},uSize:{value:i},uStone:{value:a.get(e.id===`ice`?`frost`:e.id===`space`?`walnut`:`calacatta`)??t.uNoise.value},uVein:{value:a.get(`nero`)??t.uNoise.value},uMetal:{value:e.metallic},uPolish:{value:e.mirror},uGrit:{value:e.grit}};function p(t,n=l.texture){return new P({defines:y(e),vertexShader:`varying vec3 vPos,vN; varying float vLayer; uniform float layer;
      void main(){
        vec4 p=vec4(position,1.);
        #ifdef USE_INSTANCING
          p=instanceMatrix*p;
        #endif
        vPos=(modelMatrix*p).xyz;
        vN=mat3(modelMatrix)*normal;
        vLayer=layer;
        gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
      }`,fragmentShader:U+uu,uniforms:{...f,layer:{value:t},uPaint:{value:n}}})}let m=new H(new lu(.996,.093,.996,1,.015),p(0),64);for(let e=0;e<64;e++)m.setMatrixAt(e,new V().makeTranslation(e%8-3.5,-.0465,Math.floor(e/8)-3.5));s.add(m);for(let[e,t,n,r]of[[8.76,.12,-.079,1],[8.68,.26,-.235,2],[8.8,.088,-.37,2]]){let i=new O(new lu(e,t,e,3,.046),p(r,d.texture));i.position.y=n,s.add(i)}let h={city:[6.48,144,.56],glow:[6.48,144,.56],marble:[6.22,96,.73],royal:[6.37,8,.58],ice:[6.44,12,1.32],alps:[6.17,24,.91]};if(h[e.id]){let[t,n,r]=h[e.id],i=new O(new cr(t,t-.46,r,n),p(3));i.position.y=-.414-r*.5,s.add(i)}else if(e.id===`space`){let e=new O(new lu(9.46,.35,9.46,3,.11),p(3));e.position.y=-.589,s.add(e)}let E;return{scene:s,field:function(e){let{ctx:t}=u;t.setTransform(96,0,0,96,384,384),t.clearRect(-4,-4,8,8),t.globalAlpha=1,t.fillStyle=`black`,t.fillRect(-4,-4,8,8),t.globalCompositeOperation=`lighter`;for(let n of e){if(!n.visible)continue;let{x:e,y:r,z:i}=n.position;t.globalAlpha=1/(1+4*r),t.save(),t.translate(e-.094,i+.17),t.rotate(.49),t.scale(.68,1.3);let a=t.createRadialGradient(0,0,.14,0,0,.64);a.addColorStop(0,`#ff0000a6`),a.addColorStop(.68,`#ff000048`),a.addColorStop(1,`#ff000000`),t.fillStyle=a,t.fillRect(-.65,-.65,1.3,1.3),t.restore();let o=t.createRadialGradient(e,i,.05,e,i,.96),s=n.userData.side===`w`?`#00ff00`:`#0000ff`;o.addColorStop(0,s),o.addColorStop(.3,s+`c5`),o.addColorStop(.55,s+`58`),o.addColorStop(1,s+`00`),t.fillStyle=o,t.fillRect(e-1,i-1,2,2);let c=t.createRadialGradient(e,i,.13,e-.055,i+.072,.54);c.addColorStop(0,`#f00`),c.addColorStop(.32,`#ff0000f0`),c.addColorStop(.63,`#ff00004c`),c.addColorStop(1,`#ff000000`),t.fillStyle=c,t.fillRect(e-.7,i-.7,1.4,1.4)}u.texture.needsUpdate=!0},paint:function(t,n,r){let{ctx:i}=l;i.setTransform(128,0,0,128,512,512),i.clearRect(-4,-4,8,8);function a(e,t,n){let{x:r,z:a}=Z(e);i.fillStyle=t+n,i.strokeStyle=t,i.lineWidth=.033,i.fillRect(r-.49,a-.49,.98,.98),i.strokeRect(r-.462,a-.462,.924,.924)}if(!r){if(t.last)for(let e of[t.last.from,t.last.to])a(e,`#ffbc40`,`42`);if(n.hover&&a(n.hover,`#ffffff`,`25`),n.selected&&a(n.selected,e.lights[0],`74`),t.options.targets)for(let e of n.targets){let{x:t,z:n}=Z(e.to);i.beginPath(),i.arc(t,n,e.captured?.405:.121,0,Math.PI*2),i.fillStyle=i.strokeStyle=e.captured?`#ff6249`:`#5efedd`,i.lineWidth=.064,e.captured||(i.fill(),i.strokeStyle=`#061532`,i.lineWidth=.032),i.stroke()}if(t.chess.isCheck()&&a(t.chess.findPiece({type:`k`,color:t.chess.turn()})[0],`#ff241e`,`ad`),n.hint){let{from:e,to:t}=n.hint,r=Z(e),o=Z(t);a(e,`#ffdc60`,`47`),a(t,`#ffdc60`,`47`),i.save(),i.translate(o.x,o.z),i.rotate(Math.atan2(o.z-r.z,o.x-r.x)),i.fillStyle=`#ffdc60`,i.beginPath(),i.moveTo(0,0),i.lineTo(-.36,.24),i.lineTo(-.36,-.24),i.fill(),i.fillRect(-r.distanceTo(o),-.061,r.distanceTo(o)-.33,.122),i.restore()}}(function(e){if(E===e)return;E=e;let{ctx:t}=d;if(t.clearRect(0,0,2048,128),E){t.textAlign=`center`,t.font=`bold 45px sans-serif`,t.fillStyle=`white`;for(let e=0;e<8;e++)t.fillText(`ABCDEFGH`[e],(e+.9)*2048/8.8,48),t.save(),t.translate((e+.9)*2048/8.8,96),t.rotate(-Math.PI/2),t.fillText(String(8-e),0,16),t.restore()}d.texture.needsUpdate=!0})(t.options.coordinates&&!r),l.texture.needsUpdate=!0},dispose(){ni(s);for(let e of[l,u,d])e.texture.dispose()}}}var td=`varying vec2 vUv;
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
`;async function nd(e,t,n){let r=document.createElement(`canvas`);r.id=`viewport`,r.ariaHidden=`true`;let a=r.getContext(`webgl2`,{alpha:!1,antialias:!1,powerPreference:`high-performance`});if(!a)return;let s=await dc(),l=new rt({canvas:r,context:a}),{software:u,hdr:d,mobile:f}=function(e){let t=e.getContext(),n=t.getExtension(`WEBGL_debug_renderer_info`),r=n?String(t.getParameter(n.UNMASKED_RENDERER_WEBGL)):``;return{software:/swiftshader|llvmpipe|software|lavapipe/i.test(r),hdr:!!t.getExtension(`EXT_color_buffer_float`),mobile:matchMedia(`(pointer: coarse)`).matches}}(l),m=Math.min(l.capabilities.maxTextureSize,a.getParameter(a.MAX_RENDERBUFFER_SIZE)),h=new uc,E=new Map,v=new dr,G=new o,ne=function(){let e=W(76),t=new tn(Uint8Array.from({length:262144},()=>e()*256),256,256,de,ee);return t.magFilter=et,t.minFilter=nr,t.wrapS=t.wrapT=or,t.generateMipmaps=!0,t.needsUpdate=!0,t}(),re=function(e,t){let n=new on(t,t,{generateMipmaps:!0,minFilter:nr}),r=new P({vertexShader:`varying float height;
      void main(){
        vec3 world=(modelMatrix*vec4(position,1.)).xyz;
        vec2 landing=world.xz-world.y*vec2(.49,-.68);
        height=world.y;
        gl_Position=vec4(landing*vec2(.25,-.25),.995-height*.72,1.);
      }`,fragmentShader:`varying float height;
      void main(){
        gl_FragColor=vec4(1.,min(height*.65,1.),0.,1.);
      }`});return{texture:n.texture,cast(t,i){e.setRenderTarget(n),e.clear(),t.overrideMaterial=r,e.render(t,i),t.overrideMaterial=null},dispose(){r.dispose(),n.dispose()}}}(l,u?384:f?768:1024),ae=new p(-6,6,6,-6,.1,32);ae.position.set(0,14,.01),ae.lookAt(0,0,0);let oe=``,N={type:d?le:ee,minFilter:nr,generateMipmaps:!0},se=new dt(u?128:f?256:512,N),S=new nn(.1,500,se);S.position.y=.89;let C=new on(1,1,{...N,depthTexture:new nt(1,1)}),w=new on(1,1,N),ce=new on(1,1,N);l.setClearColor(0,0);let ue=new c,tt=new p(-1,1,1,-1,0,1),ot={uWorld:{value:ce.texture},uMap:{value:C.texture},uDepth:{value:C.depthTexture},uSize:{value:G},uNoir:{value:0},uBloom:{value:0},uFocus:{value:0},uAperture:{value:0},uFar:{value:h.camera.far},uNear:{value:h.camera.near}},st=new O(new _(2,2),new P({uniforms:ot,vertexShader:`varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:td,depthTest:!1,depthWrite:!1}));ue.add(st);let ct=matchMedia(`(prefers-reduced-motion: reduce)`),T,ut,g,A={value:0},M=``,rn={targets:[]},x=0,an=0,F=!1,sn=!0,cn=!1,I=!0,ln=``,L=``,er=-1,z=-1,B=0;l.debug.onShaderError=(e,t,n,r)=>{console.error(e.getProgramInfoLog(t),e.getShaderInfoLog(n),e.getShaderInfoLog(r)),cn=!0};function tr(){T?.dispose(),ut?.dispose(),g?.dispose()}function rr(){let e=sn;if(sn){let e=u?{hint:rn.hint,targets:[]}:rn;g.pose(t,e,h);let n=[t.chess.fen(),h.explore,e.selected,e.motion?.progress,e.drag?.x,e.drag?.y,M].join(`/`);oe!==n&&(re.cast(g.scene,ae),ut.field(g.pool),oe=n),ut.paint(t,e,h.explore),sn=!1}if(ot.uAperture.value=h.explore?9:2.45,ot.uFocus.value=h.explore?h.range:h.camera.position.length(),T.animate?.(A.value),(I||A.value-z>=1/24)&&(l.setRenderTarget(ce),l.clear(),l.render(T.scene,h.camera),z=A.value),(I||e||A.value-er>=1/15)&&(l.setRenderTarget(w),l.clear(),w.texture.generateMipmaps=!1,l.render(T.scene,h.mirror),w.texture.generateMipmaps=!0,l.render(g.scene,h.mirror),er=A.value,l.setRenderTarget(C),l.clear(),C.texture.generateMipmaps=!1,l.render(ut.scene,h.camera),C.texture.generateMipmaps=!0,l.render(g.scene,h.camera)),I=!1,l.setRenderTarget(null),l.render(ue,tt),cn)throw Error(`WebGL shader compilation failed`);r.dataset.rendered!==M&&(r.dataset.rendered=M)}function ir(e){if(x=0,F||!T)return;let r=!u&&!ct.matches&&t.options.motion&&!document.hidden;if(sn||r&&e-an>=31){r&&(A.value+=Math.min(.12,(e-an)/1e3)),an=e;try{rr()}catch(e){console.warn(e),n();return}}r&&ar()}function ar(){!x&&!F&&(x=requestAnimationFrame(ir))}function b(e=rn){if(rn=e,u){let n=[t.chess.fen(),M,t.options.coordinates,e.hint?.lan,h.explore].join(`/`);if(!I&&ln===n)return;ln=n}sn=!0,ar()}let sr=function(e,t,n,r,i){let a=document.querySelector(`#game`),s=document.querySelector(`#orbit`),c=document.querySelector(`#camera`),l=document.querySelector(`#play`),u=new Map,d=s.querySelectorAll(`[data-shot]`),f=0;function p(e){cancelAnimationFrame(f),u.clear(),t.explore=e,a.classList.toggle(`exploring`,e),s.hidden=!e,e?(d[0].click(),l.focus()):(document.getElementById(`board`).dispatchEvent(new Event(`restore-view`)),n(),c.focus())}c.onclick=()=>p(!0),l.onclick=()=>p(!1);for(let e of d)e.onclick=()=>{cancelAnimationFrame(f);let a={aim:t.aim.clone(),range:t.range,turn:t.turn,tilt:t.tilt},o=e.dataset.shot;for(let t of d)t.ariaPressed=String(t===e);let c=Math.max(1,Math.min(1.42,t.bounds.height/t.bounds.width));if(o===`king`){let e=Z(r.chess.findPiece({type:`k`,color:`w`})[0]);t.aim.set(e.x-.28,.71,e.z-.03),t.turn=23,t.tilt=9,t.range=4.15*c}else o===`table`?(t.aim.set(0,-.1,0),t.turn=-31,t.tilt=26,t.range=14.4*c):(t.aim.set(0,.55,0),t.turn=-86,t.tilt=5,t.range=9.3*c);if(i||!r.options.motion||matchMedia(`(prefers-reduced-motion: reduce)`).matches||s.hidden||!s.contains(document.activeElement)){n();return}let l={aim:t.aim.clone(),range:t.range,turn:t.turn,tilt:t.tilt},u=D.euclideanModulo(l.turn-a.turn+180,360)-180,p=performance.now();function m(e){let r=D.smoothstep(e-p,0,520);t.range=D.lerp(a.range,l.range,r),t.tilt=D.lerp(a.tilt,l.tilt,r),t.turn=a.turn+u*r,t.aim.lerpVectors(a.aim,l.aim,r),n(),r<1&&(f=requestAnimationFrame(m))}m(p)};function m(e){cancelAnimationFrame(f),t.range=D.clamp(t.range*e,2.65,18),n()}function h(e){t.explore&&(e.key===`Escape`&&p(!1),(e.key===`+`||e.key===`=`)&&m(.85),e.key===`-`&&m(1.18),e.key.startsWith(`Arrow`)&&(e.preventDefault(),e.key===`ArrowLeft`&&(t.turn-=5),e.key===`ArrowRight`&&(t.turn+=5),e.key===`ArrowUp`&&(t.tilt=Math.min(85,t.tilt+4)),e.key===`ArrowDown`&&(t.tilt=Math.max(1,t.tilt-4)),n()))}return e.onwheel=e=>{e.preventDefault(),m(Math.exp(e.deltaY*.001))},e.onpointerdown=t=>{cancelAnimationFrame(f),e.setPointerCapture(t.pointerId),u.set(t.pointerId,new o(t.clientX,t.clientY))},e.onpointermove=e=>{let r=u.get(e.pointerId);if(!r)return;let i=new o(e.clientX,e.clientY);if(u.set(e.pointerId,i),u.size>1){let e=[...u.values()].find(e=>e!==i);m(r.distanceTo(e)/Math.max(1,i.distanceTo(e)))}else t.turn-=(i.x-r.x)*.28,t.tilt=D.clamp(t.tilt+(i.y-r.y)*.24,1,85),n()},e.onlostpointercapture=e=>u.delete(e.pointerId),window.addEventListener(`keydown`,h),()=>{cancelAnimationFrame(f),window.removeEventListener(`keydown`,h),a.classList.remove(`exploring`),s.hidden=!0,c.hidden=!0}}(r,h,()=>{h.update(),I=!0,!u||!h.explore?b():(window.clearTimeout(B),B=window.setTimeout(()=>b(),60))},t,u),cr=()=>{I=!0,b()};return document.addEventListener(`visibilitychange`,cr),ct.addEventListener(`change`,cr),r.addEventListener(`webglcontextlost`,n,{once:!0}),e.prepend(r),{software:u,prepare:async function(e){for(let t of new Set(e.textures)){if(E.has(t))continue;let e=await v.loadAsync(i(`materials`,t));e.wrapS=e.wrapT=lt,e.anisotropy=4,F||E.has(t)?e.dispose():E.set(t,e)}},layout:function(e,n){h.layout(e,n);let{width:r,height:i}=h.bounds,{x:a,y:o,scenery:c,reflection:d}=un(r,i,devicePixelRatio,t.options.quality,{software:u,mobile:f,limit:m});(G.x!==a||G.y!==o)&&(G.set(a,o),l.setSize(a,o,!1),C.setSize(a,o)),ce.setSize(Math.ceil(a*c),Math.ceil(o*c)),w.setSize(Math.ceil(a*d),Math.ceil(o*d));let p=[t.options.scene,t.options.quality,a,o,...h.camera.projectionMatrix.elements,...h.camera.matrixWorld.elements].join(`,`);L!==p&&(I=!0),L=p,function(){if(M===t.options.scene)return;tr(),oe=``,M=t.options.scene,I=!0;let e=ei[M],n={uLight:{value:new R(e.lights[0])},uDark:{value:new R(e.lights[1])},uWhite:{value:new R(e.tiles[0])},uBlack:{value:new R(e.tiles[1])},uRail:{value:new R(e.rail)},uZenith:{value:new R(e.zenith)},uHorizon:{value:new R(e.horizon)},uGround:{value:new R(e.ground)},uSun:{value:new R(e.sun)},uSunDir:{value:new k(.55,.22,-1).normalize()},uHaze:{value:e.haze},uTime:{value:0},uNoise:{value:ne}};A=n.uTime,T=function(e){let{s:t,u:n}=e,r=t.id===`city`?function(e){let t=new nl(e),n=W(83901),r=[],i=[],a=new R(`#04dfff`),o=new R(`#fd167b`),s=new R(`#8256ff`),c=new R(`#112148`);function l(e,a,o,s,l,u,d=!1){let f=a+91;if(r.push(new V().makeScale(s,f,l).setPosition(e,a-f/2,o)),i.push(u.r,u.g,u.b,d?.405:n()),d||n()>.58){t.box(e,a+.3,o,s*.77,.6,l*.73,c),t.box(e,a+.617,o,s*.72,.07,l*.69,u.clone().multiplyScalar(1.3),!0),t.box(e,a+.69,o,s*.68,.16,l*.65,c);for(let r=0;r<3;r++){let r=n()*3+.3,i=e+(n()-.5)*s*.54;t.pillar(i,a+.5+r/2,o,.045,r,c),t.pillar(i,a+.55+r,o,.07,.16,new R(3.9,.013,.045),!0)}}}for(let e=0;e<6;e++){let t=19+e*10,r=19+e*11;for(let i=0;i<t;i++){let c=(i+n()*.9)*Math.PI*2/t,u=Math.sin(c)*r,d=-Math.cos(c)*r;if(e===0&&(d<3||d>10&&Math.abs(u)<8))continue;let f=2.6+n()*6,p=2.6+n()*5,m=(u<0?a:o).clone().lerp(s,n()*.9);n()>.86&&m.set(n()>.6?`#ff7035`:`#bdfbff`),l(u,-21+n()*32+e*3.1,d,f,p,m)}}let u=[];for(let e of[-1,1]){let n=e<0?a:o,r=e<0?o:a,i=e*11.85;l(i,14,-5.6,4.95,5.4,n,!0),l(e*16.4,28,-11,3.4,6,r,!0),l(e*8.3,7,-16,4.1,4.7,n,!0),l(e*5.55,-8.6,-11,2.9,3.8,s,!0),l(e*15,6,5,5,4,n);for(let r=0;r<7;r++){let a=-4-r*.55;t.box(i-e*2.52,-2,a,.19,27,.27,`#142452`),r%3==0&&t.box(i-e*2.63,-2,a,.052,25,.08,n.clone().multiplyScalar(6),!0)}for(let[a,o,s,c,l,d]of[[e<0?`NEON`:`NOVA`,i-e*1.24,-4.2,-2.85,2.04,n],[e>0?`ECHO`:`LUX`,e*7.58,-9,-13.55,1.64,r],[e>0?`ZEN`:`AXIS`,e*15.3,1,-7.92,1.47,n]]){let{sign:e,tex:n}=il(a,d);e.scale.setScalar(l),e.position.set(o,s,c),t.scene.add(e),u.push(n)}for(let e=0;e<13;e++){let r=1-e*1.55;t.box(i,r,-2.87,5,.08,.13,e%3==0?n.clone().multiplyScalar(2):c,!0)}}let d=new dn;d.setAttribute(`ink`,new it(new Float32Array(i),4));let f=new H(d,new P({uniforms:e.u,fragmentShader:U+rl,vertexShader:`attribute vec4 ink;
    varying vec3 vPos,vLocal,vN,vSize; varying vec4 vInk;
    void main(){
      vPos=(instanceMatrix*vec4(position,1.)).xyz;
      vSize=vec3(instanceMatrix[0].x,instanceMatrix[1].y,instanceMatrix[2].z);
      vLocal=position+.5;vN=normal;vInk=ink;
      gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
    }`}),r.length);r.forEach((e,t)=>f.setMatrixAt(t,e)),t.scene.add(f);let p=[];for(let e=0;e<2;e++){let n=e===0?-1:1,r=new en([[-34,-19],[-13,-8],[-6.8,-5.4],[7,-6],[16,-2],[22,21]].map(([t,r])=>new k(t*n,-4.25-e*7,r+1.55*e))),i=(e===0?a:o).clone().multiplyScalar(4.2);for(let[e,n,a]of[[0,.38,new R(`#0a132e`)],[.32,.075,i],[-.22,.047,i]]){let i=new O(new at(r,80,n,8),new j({color:a}));i.position.y=e,t.scene.add(i)}for(let n=0;n<5;n++){let i=new ie,s=new O(new dn(.24,.13,1.33),new j({color:c})),l=new O(new dn(.26,.095,.25),new j({color:new R(6,7,9)})),u=new O(new dn(.18,.034,1.3),new j({color:e?a:o,blending:2}));l.position.z=.61,u.position.y=.08,i.add(s,l,u),t.scene.add(i),p.push({train:i,route:r,start:n/5})}}return{scene:t.finish(),dispose:()=>u.forEach(e=>e.dispose()),animate(e){p.forEach(({train:t,route:n,start:r})=>{let i=(e*.064+r)%1;t.position.copy(n.getPointAt(i)),t.position.y+=.52,t.lookAt(t.position.clone().add(n.getTangentAt(i)))})}}}(e):function(e){let t=new nl(e),n;switch(e.s.id){case`alps`:cl(t,e);break;case`ice`:cl(t,e),ll(t,e);break;case`noir`:ll(t,e),n=iu(t,e);break;case`glow`:n=iu(t,e);break;case`marble`:au(t,e);break;case`royal`:ou(t,e);break;case`sky`:eu(t,e);break;case`space`:n=dl(t,e)}return{scene:t.finish(),animate:n,dispose:()=>{}}}(e),i=r.scene,a=new O(new te(380,48,24),new P({side:1,depthWrite:!1,uniforms:n,defines:y(t),vertexShader:`varying vec3 vRay;
    void main(){vRay=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}`,fragmentShader:U+su}));return a.frustumCulled=!1,a.renderOrder=20,i.add(a),tu(i,e),{scene:i,animate:r.animate,dispose(){r.dispose(),ni(i)}}}({s:e,u:n}),ut=ed({s:e,u:n},se.texture,w.texture,G,E,re.texture),g=el({s:e,u:n},s,se.texture),ot.uNoir.value=Number(e.id===`noir`),ot.uBloom.value=e.bloom,l.autoClear=!0,S.update(l,T.scene),l.autoClear=!1}()},view:h,refresh:b,hit:function(e,n){let{bounds:r}=h;h.ray.setFromCamera(new o(2*(n.clientX-r.left)/r.width-1,1-2*(n.clientY-r.top)/r.height),h.camera);let i=h.ray.intersectObjects(g.pool.filter(e=>e.visible),!1)[0]?.object.userData.square;return!i||i===e?e:t.chess.get(i)?.color===`w`||rn.targets.some(e=>e.to===i)?i:e},dispose(){F=!0,window.clearTimeout(B),cancelAnimationFrame(x),document.removeEventListener(`visibilitychange`,cr),ct.removeEventListener(`change`,cr),sr(),r.remove(),tr(),st.geometry.dispose(),st.material.dispose(),Object.values(s).forEach(e=>e.dispose()),re.dispose(),E.forEach(e=>e.dispose()),C.dispose(),w.dispose(),ce.dispose(),se.dispose(),ne.dispose(),l.dispose()}}}export{nd as createRenderer};