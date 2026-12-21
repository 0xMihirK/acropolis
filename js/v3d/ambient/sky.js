import{PLANETS,airmass,computeSky,createSkyState}from"./astro.js";import{decodeStars}from"./stars-data.js";import{clamp,smoothstep}from"./core.js";export const LIMIT_MAG=3.3;export const REFERENCE_LUMINANCE=.0117;export const EXTINCTION=.42;export const TWILIGHT_LOSS=5;const FADE_FAINT=.45,FADE_BRIGHT=.35;const DARKEST_SKY=.7;const PEAK_SIRIUS=.6,PEAK_SLOPE=.24,PEAK_MAX=.8;const CATALOGUE_LIMIT=LIMIT_MAG-2.5*Math.log10(DARKEST_SKY)+FADE_FAINT;const TWINKLE_WRAP=64;const PLANET_TWINKLE=.15;const MOON_SCALE=1.25;const MOON_HALO=9;const MOON_PEAK=1.35;const LUMA=[.2126,.7152,.0722];const D2R=Math.PI/180;export function starAppearance(v,altitude,sky,sunElevation,moon=0,out={}){const mass=airmass(altitude);const magnitude=v+EXTINCTION*(mass-1);const limit=LIMIT_MAG-TWILIGHT_LOSS*smoothstep(-6,6,sunElevation)-2.5*Math.log10(Math.max(sky/REFERENCE_LUMINANCE,DARKEST_SKY))-moon;const visibility=(1-smoothstep(limit-FADE_BRIGHT,limit+FADE_FAINT,magnitude))*smoothstep(.3,2.5,altitude);out.magnitude=magnitude;out.limit=limit;out.visibility=visibility;out.peak=Math.min(PEAK_SIRIUS*Math.pow(10,-PEAK_SLOPE*(magnitude+1.46)),PEAK_MAX)*visibility;out.twinkle=Math.min(.05+.055*(mass-1),.32);return out}const BV_KEYS=[-.4,0,.3,.65,1,1.5,2];const BV_RGB=[[.62,.75,1],[.83,.88,1],[1,.97,.95],[1,.93,.84],[1,.82,.62],[1,.68,.4],[1,.6,.3]];function tintFromBV(bv,out,offset){const x=clamp(bv,BV_KEYS[0],BV_KEYS[BV_KEYS.length-1]);let i=0;while(i<BV_KEYS.length-2&&x>BV_KEYS[i+1])i++;const t=(x-BV_KEYS[i])/(BV_KEYS[i+1]-BV_KEYS[i]);let r=BV_RGB[i][0]+(BV_RGB[i+1][0]-BV_RGB[i][0])*t;let g=BV_RGB[i][1]+(BV_RGB[i+1][1]-BV_RGB[i][1])*t;let b=BV_RGB[i][2]+(BV_RGB[i+1][2]-BV_RGB[i][2])*t;const y=LUMA[0]*r+LUMA[1]*g+LUMA[2]*b;r=.5+.5*r/y;g=.5+.5*g/y;b=.5+.5*b/y;out[offset]=r;out[offset+1]=g;out[offset+2]=b}const glsl=x=>Number.isInteger(x)?`${x}.0`:`${x}`;export const STAR_VERTEX=`
uniform mat3 starToWorld;       // J2000 equatorial → world (east +X, up +Y, north −Z)
uniform vec4 starView;          // x pixel ratio, y clock (s, wrapped at ${TWINKLE_WRAP}), z scintillation 0|1, w distance (m)
uniform vec4 starSky;           // x limit before the local sky term, y exposure / reference luminance, z 1 / exposure, w 1: sample the backdrop
uniform vec3 starHorizon;       // analytic fallback: horizon and zenith radiance, zenith exponent
uniform vec3 starZenith;
uniform float starZenithPower;
uniform samplerCube starBackdrop;
uniform vec4 starMoon;          // xyz world direction of the Moon, w its glare in magnitudes
uniform float starMoonCos;      // cosine of the Moon's drawn radius: stars behind the disc are hidden
attribute vec3 starTint;
attribute vec3 starData;        // x V magnitude, y random 0..1, z scintillation weight (1 star, ${PLANET_TWINKLE} planet)
varying vec3 vStar;

void main() {
  vec3 dir = normalize(starToWorld * position);
  float alt = degrees(asin(clamp(dir.y, -1.0, 1.0)));
  // Kasten & Young air mass.
  float h = max(alt, 0.0);
  float mass = 1.0 / (sin(radians(h)) + 0.50572 * pow(h + 6.07995, -1.6364));
  float mag = starData.x + ${glsl(EXTINCTION)} * (mass - 1.0);
  vec3 sky = starSky.w > 0.5 ? texture(starBackdrop, dir).rgb
    : mix(starHorizon, starZenith, pow(max(dir.y, 0.0), starZenithPower));
  float relative = dot(sky, vec3(${LUMA.join(", ")})) * starSky.y;
  float toMoon = dot(dir, starMoon.xyz);
  float limit = starSky.x - 1.0857362 * log(max(relative, ${glsl(DARKEST_SKY)}))
    - starMoon.w * (0.3 + 2.2 * smoothstep(0.94, 0.999, toMoon));
  float vis = (1.0 - smoothstep(limit - ${glsl(FADE_BRIGHT)}, limit + ${glsl(FADE_FAINT)}, mag))
    * smoothstep(0.3, 2.5, alt) * step(toMoon, starMoonCos);
  vStar = vec3(0.0);
  if (vis <= 0.002) {
    gl_PointSize = 1.0;
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  float peak = min(${glsl(PEAK_SIRIUS)} * exp(-${glsl(PEAK_SLOPE*Math.LN10)} * (mag + 1.46)), ${glsl(PEAK_MAX)}) * vis * starSky.z;
  // Scintillation grows with air mass. Frequencies are multiples of 1/${TWINKLE_WRAP} Hz: the wrapped clock is seamless.
  float amount = starView.z * starData.z * min(0.05 + 0.055 * (mass - 1.0), 0.32);
  float seed = starData.y;
  float t = starView.y;
  float f1 = floor(40.0 + 36.0 * fract(seed * 7.13)) / ${TWINKLE_WRAP}.0;
  float f2 = floor(84.0 + 50.0 * fract(seed * 13.7)) / ${TWINKLE_WRAP}.0;
  float f3 = floor(140.0 + 40.0 * fract(seed * 29.3)) / ${TWINKLE_WRAP}.0;
  float n = 0.5 * sin(6.2831853 * (f1 * t + seed)) + 0.3 * sin(6.2831853 * (f2 * t + seed * 3.7))
    + 0.2 * sin(6.2831853 * (f3 * t + seed * 9.1));
  float flash = sin(6.2831853 * (f2 * t + seed * 5.3));
  vec3 chroma = 1.0 + amount * 0.5 * vec3(flash, 0.0, -flash);
  // Haze takes the blue first.
  vec3 tint = starTint * exp(-(mass - 1.0) * vec3(0.0, 0.035, 0.11));
  vStar = tint * chroma * (peak * (1.0 + 1.5 * amount * n));
  // Point-spread: 1.5 CSS px wide for the faint ones, 2.9 px for Sirius.
  float size = 1.7 + 1.6 * (1.0 - smoothstep(-1.5, 2.5, mag));
  gl_PointSize = max(2.0, size * 2.2 * starView.x);
  vec4 mv = viewMatrix * vec4(dir, 0.0);
  gl_Position = projectionMatrix * vec4(mv.xyz * starView.w, 1.0);
}
`;export const STAR_FRAGMENT=`
varying vec3 vStar;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 >= 1.0) discard;
  float spread = (exp(-4.5 * r2) - 0.011109) / 0.988891;
  gl_FragColor = vec4(vStar * spread, 0.0);
}
`;export const MOON_VERTEX=`
uniform vec3 moonDir;      // world direction of the Moon
uniform vec3 moonRight;    // toward celestial west on the sky (the right of a north-up view)
uniform vec3 moonUp;       // toward the Moon's north
uniform vec4 moonShape;    // x tangent of the drawn radius, y quad half-size in disc radii, z distance (m)
varying vec2 vDisc;
void main() {
  vDisc = position.xy * moonShape.y;
  vec3 offset = moonDir + (moonRight * vDisc.x + moonUp * vDisc.y) * moonShape.x;
  vec4 mv = viewMatrix * vec4(offset, 0.0);
  gl_Position = projectionMatrix * vec4(mv.xyz * moonShape.z, 1.0);
}
`;export const MOON_FRAGMENT=`
uniform vec3 moonDir;
uniform vec3 moonRight;
uniform vec3 moonUp;
uniform vec3 moonSun;      // unit vector from the Moon toward the Sun (world)
uniform vec3 moonColor;    // radiance of the sunlit surface
uniform vec3 moonGlow;     // radiance of the aureole at the limb
uniform vec4 moonShape;
varying vec2 vDisc;

float moonSea(vec2 p, vec2 c, float size) { vec2 d = p - c; return exp(-dot(d, d) / size); }

// The near side's maria as a north-up observer in the northern hemisphere sees them (Crisium on the right).
float moonMaria(vec2 p) {
  float m = 0.95 * moonSea(p, vec2(-0.28, 0.52), 0.090)    // Imbrium
    + 0.85 * moonSea(p, vec2(-0.62, 0.12), 0.110)          // Procellarum
    + 0.80 * moonSea(p, vec2(0.28, 0.42), 0.045)           // Serenitatis
    + 0.80 * moonSea(p, vec2(0.42, 0.14), 0.050)           // Tranquillitatis
    + 0.70 * moonSea(p, vec2(0.72, 0.28), 0.018)           // Crisium
    + 0.65 * moonSea(p, vec2(0.64, -0.10), 0.030)          // Fecunditatis
    + 0.60 * moonSea(p, vec2(0.42, -0.28), 0.016)          // Nectaris
    + 0.75 * moonSea(p, vec2(-0.18, -0.38), 0.060)         // Nubium
    + 0.65 * moonSea(p, vec2(-0.52, -0.40), 0.022);        // Humorum
  return min(m, 1.0);
}

void main() {
  float r2 = dot(vDisc, vDisc);
  float r = sqrt(r2);
  // Aureole: moonlight scattered by the haze, gone before the quad's edge.
  vec3 color = moonGlow * exp(-0.9 * max(r - 1.0, 0.0)) * (1.0 - smoothstep(0.7 * moonShape.y, moonShape.y, r));
  if (r2 < 1.0) {
    vec3 normal = vDisc.x * moonRight + vDisc.y * moonUp - sqrt(1.0 - r2) * moonDir;
    float lit = dot(normal, moonSun);
    // Lunar regolith scatters back toward the Sun: the disc is nearly flat-lit, with a soft terminator.
    float shade = smoothstep(-0.02, 0.14, lit) * (0.72 + 0.28 * sqrt(max(lit, 0.0)));
    float albedo = 1.0 - 0.30 * moonMaria(vDisc);
    float limb = clamp((1.0 - r) / max(fwidth(r), 1e-4), 0.0, 1.0);
    color += moonColor * (shade * albedo * limb);
  }
  gl_FragColor = vec4(color, 0.0);
}
`;export class Sky{constructor(ctx){this.ctx=ctx;const{THREE}=ctx;this.animating=false;this.state=createSkyState();this.synced=false;this.zenithLimit=-99;this.moonUp=false;const catalogue=decodeStars();let count=0;for(let i=0;i<catalogue.count;i++)if(catalogue.v[i]<=CATALOGUE_LIMIT)count++;this.starCount=count;this.pointCount=count+PLANETS.length;const position=new Float32Array(this.pointCount*3);const tint=new Float32Array(this.pointCount*3);const data=new Float32Array(this.pointCount*3);let k=0;for(let i=0;i<catalogue.count;i++){if(catalogue.v[i]>CATALOGUE_LIMIT)continue;const ra=catalogue.ra[i],dec=catalogue.dec[i],cd=Math.cos(dec);position[k*3]=cd*Math.cos(ra);position[k*3+1]=cd*Math.sin(ra);position[k*3+2]=Math.sin(dec);tintFromBV(catalogue.bv[i],tint,k*3);data[k*3]=catalogue.v[i];data[k*3+1]=(.6180339887*(i+1)+.137*Math.sin(i*12.9898))%1;data[k*3+2]=1;k++}for(let i=0;i<PLANETS.length;i++){const j=count+i;position[j*3+2]=-1;tintFromBV(this.state.planets[i].bv,tint,j*3);data[j*3]=99;data[j*3+1]=.21+.19*i;data[j*3+2]=PLANET_TWINKLE}this.starPosition=new THREE.BufferAttribute(position,3);this.starData=new THREE.BufferAttribute(data,3);const starGeometry=new THREE.BufferGeometry;starGeometry.setAttribute("position",this.starPosition);starGeometry.setAttribute("starTint",new THREE.BufferAttribute(tint,3));starGeometry.setAttribute("starData",this.starData);this.starUniforms={starToWorld:new THREE.Uniform(new THREE.Matrix3),starView:new THREE.Uniform(new THREE.Vector4(1,0,1,3e3)),starSky:new THREE.Uniform(new THREE.Vector4(-99,1/REFERENCE_LUMINANCE,1,0)),starHorizon:new THREE.Uniform(new THREE.Vector3(.015,.0174,.0249)),starZenith:new THREE.Uniform(new THREE.Vector3(.0094,.0117,.0178)),starZenithPower:new THREE.Uniform(.42),starBackdrop:new THREE.Uniform(null),starMoon:new THREE.Uniform(new THREE.Vector4(0,-1,0,0)),starMoonCos:new THREE.Uniform(2)};const additive={blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor,depthTest:true,depthWrite:false,transparent:false,toneMapped:false,fog:false};this.starMaterial=new THREE.ShaderMaterial({name:"ambient-stars",uniforms:this.starUniforms,vertexShader:STAR_VERTEX,fragmentShader:STAR_FRAGMENT,...additive});this.stars=new THREE.Points(starGeometry,this.starMaterial);this.stars.name="AMBIENT_STARS";const moonGeometry=new THREE.BufferGeometry;moonGeometry.setAttribute("position",new THREE.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));moonGeometry.setIndex([0,1,2,0,2,3]);this.moonUniforms={moonDir:new THREE.Uniform(new THREE.Vector3(0,1,0)),moonRight:new THREE.Uniform(new THREE.Vector3(1,0,0)),moonUp:new THREE.Uniform(new THREE.Vector3(0,0,-1)),moonSun:new THREE.Uniform(new THREE.Vector3(0,1,0)),moonColor:new THREE.Uniform(new THREE.Vector3),moonGlow:new THREE.Uniform(new THREE.Vector3),moonShape:new THREE.Uniform(new THREE.Vector4(.0057,MOON_HALO,3e3,0))};this.moonMaterial=new THREE.ShaderMaterial({name:"ambient-moon",uniforms:this.moonUniforms,vertexShader:MOON_VERTEX,fragmentShader:MOON_FRAGMENT,side:THREE.DoubleSide,...additive});this.moon=new THREE.Mesh(moonGeometry,this.moonMaterial);this.moon.name="AMBIENT_MOON";let order=9e3;for(const object of[this.stars,this.moon]){object.frustumCulled=false;object.matrixAutoUpdate=false;object.renderOrder=order++;object.castShadow=object.receiveShadow=false;object.raycast=()=>{};object.userData.ambient=true;object.userData.hoverOverlay=true;object.visible=false;ctx.root.add(object)}this._moonColor=new THREE.Vector3;this._moonGlow=new THREE.Vector3;this._scratch={}}_sync(frame){if(typeof frame.date!=="string"||frame.date.length<10||!Number.isFinite(frame.hours))return;const sky=computeSky(frame.date,frame.hours,this.state);this.synced=true;const m=sky.j2000ToWorld;this.starUniforms.starToWorld.value.set(m[0],m[1],m[2],m[3],m[4],m[5],m[6],m[7],m[8]);const position=this.starPosition.array,data=this.starData.array;for(let i=0;i<sky.planets.length;i++){const planet=sky.planets[i],j=this.starCount+i;position[j*3]=planet.dir[0];position[j*3+1]=planet.dir[1];position[j*3+2]=planet.dir[2];data[j*3]=planet.mag}this.starPosition.addUpdateRange(this.starCount*3,sky.planets.length*3);this.starPosition.needsUpdate=true;this.starData.addUpdateRange(this.starCount*3,sky.planets.length*3);this.starData.needsUpdate=true;const sun=frame.sunElevation;this.baseLimit=LIMIT_MAG-TWILIGHT_LOSS*smoothstep(-6,6,sun);const moon=sky.moon,u=this.moonUniforms;const dx=moon.world[0],dy=moon.world[1],dz=moon.world[2];u.moonDir.value.set(dx,dy,dz);u.moonSun.value.set(moon.sunFromMoon[0],moon.sunFromMoon[1],moon.sunFromMoon[2]);const px=moon.eclipticPole[0],py=moon.eclipticPole[1],pz=moon.eclipticPole[2];let rx=dy*pz-dz*py,ry=dz*px-dx*pz,rz=dx*py-dy*px;const rl=Math.hypot(rx,ry,rz)||1;rx/=rl;ry/=rl;rz/=rl;u.moonRight.value.set(rx,ry,rz);u.moonUp.value.set(ry*dz-rz*dy,rz*dx-rx*dz,rx*dy-ry*dx);const radius=moon.angularRadius*D2R*MOON_SCALE;u.moonShape.value.x=Math.tan(radius);this.starUniforms.starMoonCos.value=Math.cos(radius*1.15);const phase=moon.phaseAngle;const flux=Math.pow(10,-.4*(.026*phase+4e-9*phase**4));const surface=Math.pow(flux/Math.max(moon.illumination,.02),.45);const mass=airmass(moon.alt)-1;const day=smoothstep(-8,2,sun);const level=MOON_PEAK*surface*(1-.91*day)*smoothstep(-1.2,.2,moon.alt);this._moonColor.set(level*Math.exp(-.28*mass),level*.96*Math.exp(-.39*mass),level*.88*Math.exp(-.57*mass));const glow=.03*Math.pow(moon.illumination,1.5)*surface*(1-day)*smoothstep(-1.2,3,moon.alt)*Math.exp(-.39*mass);this._moonGlow.set(glow*.92,glow*.96,glow);this.moonUp=moon.alt>-1.2&&level>1e-4;this.starUniforms.starMoon.value.set(dx,dy,dz,Math.pow(moon.illumination,1.5)*(1-day)*smoothstep(-2,10,moon.alt)*Math.exp(-.39*mass))}_skyInView(camera){const e=camera.matrixWorld.elements,p=camera.projectionMatrixInverse.elements;for(let i=0;i<6;i++){const x=i%3-1,y=i<3?1:-1;const w=p[3]*x+p[7]*y+p[11]+p[15];const vx=(p[0]*x+p[4]*y+p[8]+p[12])/w,vy=(p[1]*x+p[5]*y+p[9]+p[13])/w,vz=(p[2]*x+p[6]*y+p[10]+p[14])/w;const up=e[1]*vx+e[5]*vy+e[9]*vz;if(up>.017*Math.hypot(vx,vy,vz))return true}return false}update(frame){const{camera,renderer,scene}=this.ctx;if(frame.clockChanged||!this.synced)this._sync(frame);if(!this.synced){this.animating=false;return}const exposure=clamp(renderer.toneMappingExposure||1,.25,4);const distance=camera.far*.5;const u=this.starUniforms;u.starView.value.set(frame.pixelRatio,frame.time%TWINKLE_WRAP,frame.motion?1:0,distance);const background=scene.background;const cube=background&&background.isCubeTexture?background:null;u.starBackdrop.value=cube;u.starSky.value.set(this.baseLimit,exposure/REFERENCE_LUMINANCE,1/exposure,cube?1:0);const air=frame.look?.air;let zenith=REFERENCE_LUMINANCE;if(air){u.starHorizon.value.set(air.horizon[0],air.horizon[1],air.horizon[2]);u.starZenith.value.set(air.zenith[0],air.zenith[1],air.zenith[2]);u.starZenithPower.value=air.zenithPower;zenith=LUMA[0]*air.zenith[0]+LUMA[1]*air.zenith[1]+LUMA[2]*air.zenith[2]}this.zenithLimit=this.baseLimit-2.5*Math.log10(Math.max(zenith*exposure/REFERENCE_LUMINANCE,DARKEST_SKY));this.stars.visible=this.zenithLimit>-4.6;const m=this.moonUniforms;m.moonShape.value.z=distance;m.moonColor.value.copy(this._moonColor).multiplyScalar(1/exposure);m.moonGlow.value.copy(this._moonGlow).multiplyScalar(1/exposure);this.moon.visible=this.moonUp;this.animating=frame.motion===1&&!frame.indoor&&this.zenithLimit>.3&&this._skyInView(camera)}setQuality(){}setEnabled(){}info(){const sky=this.state,frame=this.ctx.frame;if(!this.synced)return{synced:false};const exposure=clamp(this.ctx.renderer.toneMappingExposure||1,.25,4);const air=frame.look?.air;const position=this.starPosition.array,data=this.starData.array,m=sky.j2000ToWorld;const moonGlare=this.starUniforms.starMoon.value.w;let visible=0,brightest=0;const scratch=this._scratch;for(let i=0;i<this.pointCount;i++){const x=position[i*3],y=position[i*3+1],z=position[i*3+2];const up=clamp(m[3]*x+m[4]*y+m[5]*z,-1,1);const altitude=Math.asin(up)/D2R;if(altitude<.3)continue;let luminance=REFERENCE_LUMINANCE;if(air){const zen=Math.pow(Math.max(up,0),air.zenithPower);luminance=0;for(let c=0;c<3;c++)luminance+=LUMA[c]*(air.horizon[c]+(air.zenith[c]-air.horizon[c])*zen)}const star=starAppearance(data[i*3],altitude,luminance*exposure,frame.sunElevation,.3*moonGlare,scratch);if(star.visibility>.05)visible++;if(star.peak>brightest)brightest=star.peak}const round=(v,d=2)=>Math.round(v*10**d)/10**d;return{catalogue:this.starCount,visible,brightestPeak:round(brightest,3),zenithLimit:round(this.zenithLimit),backdrop:this.starUniforms.starSky.value.w?"cube":"analytic",exposure:round(exposure),lst:round(sky.lst,3),animating:this.animating,moon:{alt:round(sky.moon.alt),az:round(sky.moon.az),illumination:round(sky.moon.illumination,3),waxing:sky.moon.waxing,shown:this.moon.visible,radiance:this.moonUniforms.moonColor.value.toArray().map(v=>round(v,3))},planets:sky.planets.map(p=>({name:p.name,alt:round(p.alt),az:round(p.az),mag:round(p.mag)}))}}dispose(){for(const object of[this.stars,this.moon]){object.removeFromParent();object.geometry.dispose();object.material.dispose()}this.starUniforms.starBackdrop.value=null}}
