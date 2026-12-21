import*as THREE from"three";export const AIR={day:{horizon:[1.44,1.23,.96],zenith:[.27,.5,.91],glow:[.51,.34,.17],airlight:[.31,.32,.34],visibility:6520,scaleHeight:290,zenithPower:.48,nearFalloff:105},golden:{horizon:[1.55,.93,.6],zenith:[.33,.61,1.12],glow:[.66,.29,.1],airlight:[.37,.27,.2],visibility:4e3,scaleHeight:240,zenithPower:.72,nearFalloff:105},dusk:{horizon:[.21,.25,.37],zenith:[.027,.067,.22],glow:[.27,.115,.032],airlight:[.043,.071,.13],visibility:5e3,scaleHeight:265,zenithPower:.45,nearFalloff:65}};export const extinction=profile=>-Math.log(.02)/profile.visibility;export const HAZE_GLSL=`
uniform mat4 hazeProjection;
uniform mat4 hazeCameraWorld;
uniform vec3 hazeAirlight;
uniform vec3 hazeHorizon;
uniform float hazeExtinction;
uniform vec3 hazeSun;
uniform vec3 hazeGlow;
uniform float hazeHeight;
uniform float hazeNearFalloff;

vec3 acropolisAerial(vec3 surface, vec2 uv, float depth) {
  // The analytic environment already contains the sky's optical depth.
  if (depth >= 0.999999) return surface;
  vec4 point = hazeProjection * vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
  vec3 segment = mat3(hazeCameraWorld) * (point.xyz / point.w);
  float distanceM = length(segment);
  vec3 direction = segment / max(distanceM, 0.0001);
  float start = hazeCameraWorld[3].y;
  float stop = start + segment.y;
  // Exclude underground air and integrate just the atmosphere above natural grade.
  if (max(start, stop) <= 0.0) return surface;
  float above = min(start, stop) >= 0.0 ? 1.0 : max(start, stop) / max(abs(segment.y), 0.0001);
  float low = max(0.0, min(start, stop));
  float heightSpan = abs(max(start, 0.0) - max(stop, 0.0)) / hazeHeight;
  float column = distanceM * above * exp(-low / hazeHeight);
  if (heightSpan > 0.001) column *= (1.0 - exp(-heightSpan)) / heightSpan;
  float rangeRatio = distanceM / max(hazeNearFalloff, 1.0);
  column *= 1.0 - 0.87 * (1.0 - exp(-rangeRatio)) / max(0.0001, rangeRatio);
  float transmittance = exp(-column * hazeExtinction);
  float forwardScatter = pow(max(dot(direction, hazeSun), 0.0), 5.0);
  // Near surfaces retain their contrast. On long sightlines the accumulated
  // aerosol scatters the same pale radiance shown immediately above the skyline.
  vec3 skyline = hazeHorizon * 0.76 + hazeGlow * forwardScatter * 0.45;
  vec3 scattered = mix(hazeAirlight, skyline, smoothstep(250.0, 580.0, distanceM));
  return surface * transmittance + scattered * (1.0 - transmittance);
}`;export function atmosphereUniforms(){return{hazeProjection:new THREE.Uniform(new THREE.Matrix4),hazeCameraWorld:new THREE.Uniform(new THREE.Matrix4),hazeAirlight:new THREE.Uniform(new THREE.Vector3),hazeHorizon:new THREE.Uniform(new THREE.Vector3),hazeExtinction:new THREE.Uniform(0),hazeSun:new THREE.Uniform(new THREE.Vector3),hazeGlow:new THREE.Uniform(new THREE.Vector3),hazeHeight:new THREE.Uniform(1),hazeNearFalloff:new THREE.Uniform(1)}}export function updateAtmosphere(uniforms,camera,profile,sun){camera.updateMatrixWorld();uniforms.hazeProjection.value.copy(camera.projectionMatrixInverse);uniforms.hazeCameraWorld.value.copy(camera.matrixWorld);uniforms.hazeAirlight.value.fromArray(profile.airlight);uniforms.hazeHorizon.value.fromArray(profile.horizon);uniforms.hazeExtinction.value=profile.visibility===Infinity?0:extinction(profile);uniforms.hazeSun.value.copy(sun);uniforms.hazeGlow.value.fromArray(profile.glow);uniforms.hazeHeight.value=profile.scaleHeight;uniforms.hazeNearFalloff.value=profile.nearFalloff??1}export function skyTexture(profile,direction,reuse=null){const width=512,height=256;const data=reuse?.image?.data?.length===width*height*4?reuse.image.data:new Uint16Array(width*height*4);const encode=THREE.DataUtils.toHalfFloat;for(let y=0;y<height;y++){const elevation=((y+.5)/height-.5)*Math.PI;const up=Math.sin(elevation),horizontal=Math.cos(elevation);const zenith=Math.pow(Math.max(up,0),profile.zenithPower??.66);for(let x=0;x<width;x++){const azimuth=((x+.5)/width-.5)*Math.PI*2;const dot=(direction.x*Math.cos(azimuth)+direction.z*Math.sin(azimuth))*horizontal+direction.y*up;const solarAzimuth=Math.cos(azimuth)*direction.x+Math.sin(azimuth)*direction.z;const forward=Math.pow(Math.max(dot,0),5)*(1-zenith*.45);const horizonGlow=.32*(1-zenith)*Math.pow(Math.max(solarAzimuth,0),3);const scatter=forward+horizonGlow;const offset=(y*width+x)*4;for(let c=0;c<3;c++){data[offset+c]=encode(THREE.MathUtils.lerp(profile.horizon[c],profile.zenith[c],zenith)+scatter*profile.glow[c])}data[offset+3]=15360}}if(reuse&&reuse.image.data===data){reuse.needsUpdate=true;return reuse}const sky=new THREE.DataTexture(data,width,height,THREE.RGBAFormat,THREE.HalfFloatType);sky.mapping=THREE.EquirectangularReflectionMapping;sky.colorSpace=THREE.LinearSRGBColorSpace;sky.minFilter=sky.magFilter=THREE.LinearFilter;sky.wrapS=THREE.RepeatWrapping;sky.needsUpdate=true;return sky}
