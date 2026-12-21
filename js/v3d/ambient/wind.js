const PLANT=/foliage|leaf|leaves|bract|flower|bougainvillea|hedge|shrub|palm|plant|grass|lotus|petiole|fern|bamboo|crown/i;const NOT_PLANT=/ochre|tower|lantern|roof|wall|brick|stone|metal|tank|pot_|terracotta|atlas|glass|paint|steel|concrete|treemass/i;const BARK=/bark|trunk|branch|twig|stem/i;const LAWN=/lawn|turf|verge/i;const ROOTED=-1e4;const GUST_WAVES=[55,23];const GUST_WRAP=GUST_WAVES[0]*GUST_WAVES[1];const VERTEX_UNIFORMS=`
uniform float ambWindTime;
uniform float ambWindTravel;   // metres the gust field has moved downwind (wrapped at ${GUST_WRAP}.0)
uniform vec4 ambWind;          // xy: unit direction the air moves toward (world xz); z: strength 0..1; w: master amplitude
uniform float ambWindFlutter;  // 1 high tier, 0 low tier
attribute float ambWindBase;   // ${ROOTED}: rooted at the origin; otherwise world-space base height of merged geometry
float ambHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
`;const vertexSway=kind=>`
{
  #ifdef USE_INSTANCING
    mat4 ambM = modelMatrix * instanceMatrix;
  #else
    mat4 ambM = modelMatrix;
  #endif
  vec3 ambWorld = (ambM * vec4(transformed, 1.0)).xyz;
  bool ambMerged = ambWindBase > -9000.0;
  vec3 ambRoot = ambMerged ? vec3(ambWorld.x, ambWindBase, ambWorld.z) : ambM[3].xyz;
  // Height above the root in world space: independent of how the asset or its instances are rotated.
  float ambH = clamp(ambWorld.y - ambRoot.y, 0.0, 24.0);
  vec2 ambDir = ambWind.xy;
  vec2 ambSide = vec2(-ambDir.y, ambDir.x);
  // Rooted plants: a random phase and natural frequency per plant (every LOD shares the root, so they agree).
  // Merged geometry has no per-plant root: one frequency and a phase that varies smoothly across it, so
  // neighbouring vertices always move together.
  float ambSeed = ambMerged ? 0.4912 : ambHash(floor(ambRoot.xz * 2.0 + 0.5));
  float ambLag = ambMerged ? dot(ambRoot.xz, vec2(0.31, 0.23)) : ambSeed * 6.2832;
  // Gust waves carried downwind with the air.
  float ambS = dot(ambRoot.xz, ambDir);
  float ambG = 6.2832 * (ambS - ambWindTravel);
  float ambGust = 0.5 + 0.32 * sin(ambG / ${GUST_WAVES[0]}.0) + 0.18 * sin(ambG / ${GUST_WAVES[1]}.0 + 1.7);
  float ambW = ambWind.z * (0.55 + 0.45 * ambGust);
  vec3 ambD = vec3(0.0);
  ${kind===2?`
  float ambB = min(ambH / 0.6, 1.25); ambB *= ambB;
  float ambPh = ambWindTime * (1.1 + 0.4 * fract(ambSeed * 7.0)) * 6.2832 + ambLag - ambS * 0.9;
  ambD.xz += ambDir * ambB * (0.035 * ambW * ambW + 0.025 * ambW * sin(ambPh));
  ambD.xz += ambSide * ambB * 0.012 * ambW * sin(ambPh * 0.73 + 1.3);
  `:`
  // Quadratic up the trunk (1 at 8 m), levelling off for tall trees (1.9 at 16 m, never above 2.7).
  float ambB = ambH / 8.0; ambB *= ambB; ambB = 1.6 * ambB / (1.0 + 0.6 * ambB);
  float ambF = 0.32 + 0.26 * fract(ambSeed * 13.0);   // natural frequency, Hz
  float ambPh = ambWindTime * ambF * 6.2832 + ambLag - ambS * 0.35;
  float ambSway = sin(ambPh) + 0.35 * sin(ambPh * 2.13 + 0.7);
  ambD.xz += ambDir * ambB * (0.045 * ambW * ambW + 0.032 * ambW * ambSway);
  ambD.xz += ambSide * ambB * 0.016 * ambW * sin(ambPh * 0.81 + 2.1);
  ambD.y -= ambB * 0.006 * ambW * ambW;  // the crown dips slightly as it leans
  `}
  ${kind===0?"":`
  // Leaf flutter: coherent over ~0.5 m, stronger toward the crown and in gusts, almost nothing on hedges.
  float ambFl = ambWindFlutter * (0.2 + 0.8 * smoothstep(0.4, 3.0, ambH)) * (0.25 + 0.75 * ambW);
  vec3 ambQ = ambWorld * vec3(1.9, 1.5, 2.3);
  float ambT = ambWindTime * 6.2832;
  ambD += ambFl * vec3(
    0.006 * sin(ambT * 2.3 + ambQ.x + ambQ.y * 0.7),
    0.009 * sin(ambT * 3.3 + ambQ.y + ambQ.z * 0.6 + 1.3),
    0.006 * sin(ambT * 1.9 + ambQ.z + ambQ.x * 0.5 + 2.6));
  `}
  // World displacement → object space (rotation · uniform-ish scale).
  float ambInv = 1.0 / max(dot(ambM[0].xyz, ambM[0].xyz), 1e-6);
  transformed += ambWind.w * (transpose(mat3(ambM)) * ambD) * ambInv;
}
`;export class Wind{constructor(ctx){this.ctx=ctx;const{THREE}=ctx;this.THREE=THREE;this.uniforms={ambWindTime:new THREE.Uniform(0),ambWindTravel:new THREE.Uniform(0),ambWind:new THREE.Uniform(new THREE.Vector4(.6,.6,.5,1)),ambWindFlutter:new THREE.Uniform(ctx.lowTier?0:1)};this.materials=new Map;this.rejected=new WeakSet;this.meshes=new Set;this.meshList=[];this.waters=[];this.enabled=true;this.animating=false;this.travel=0;this.visible=0;this.seenVersion=-1;this.patchErrors=0;this._frustum=new THREE.Frustum;this._pm=new THREE.Matrix4;this._sphere=new THREE.Sphere;this._v=new THREE.Vector3}classify(material,mesh){const name=`${material.name??""} ${mesh?.name??""} ${mesh?.userData?.mat??""}`;if(!material.isMeshStandardMaterial&&!material.isMeshLambertMaterial&&!material.isMeshPhongMaterial)return-1;if(NOT_PLANT.test(material.name??""))return-1;if(/^(interior|furniture|sanitary|fixture)$/.test(mesh?.userData?.category??""))return-1;const cutout=!!(material.alphaMap||material.alphaTest>0||material.transparent);if(/grass/i.test(material.name??""))return cutout?2:-1;if(LAWN.test(name))return-1;if(BARK.test(material.name??""))return 0;if(PLANT.test(name))return 1;return-1}addFoliage(material,mesh){if(!material||this.materials.has(material))return;const kind=this.classify(material,mesh);if(kind<0)return;this.materials.set(material,kind);const patch=shader=>this.inject(shader,kind);if(this.ctx.patchMaterial)this.ctx.patchMaterial(material,`ambient-wind-${kind}`,patch);else{const original=material.onBeforeCompile;const key=material.customProgramCacheKey();material.customProgramCacheKey=()=>`${key}|ambient-wind-${kind}`;material.onBeforeCompile=function(shader,renderer){original.call(this,shader,renderer);patch(shader)};material.needsUpdate=true}material.defaultAttributeValues={...material.defaultAttributeValues??{},ambWindBase:[ROOTED]};if(!this.collecting)this.seenVersion=-1}discover(root){root.traverse(mesh=>{if(!mesh.isMesh||mesh.userData.ambient||Array.isArray(mesh.material))return;this.addFoliage(mesh.material,mesh)})}inject(shader,kind){Object.assign(shader.uniforms,this.uniforms);shader.vertexShader=shader.vertexShader.replace("#include <common>",`#include <common>
${VERTEX_UNIFORMS}`);const sway=vertexSway(kind);if(shader.vertexShader.includes("#include <begin_vertex>")){shader.vertexShader=shader.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
${sway}`)}else if(shader.vertexShader.includes("#include <project_vertex>")){shader.vertexShader=shader.vertexShader.replace("#include <project_vertex>",`${sway}
#include <project_vertex>`)}else this.patchErrors++}_collect(){this.collecting=true;try{this._collectMeshes()}finally{this.collecting=false}}_collectMeshes(){const{THREE}=this;const scene=this.ctx.scene;const box=new THREE.Box3;scene.updateMatrixWorld();scene.traverse(mesh=>{const material=mesh.material;if(!mesh.isMesh||mesh.userData.ambient||Array.isArray(material)||!material||this.materials.has(material))return;if(BARK.test(material.name??"")&&!this.rejected.has(material)){if(this.classify(material,mesh)===0)this.addFoliage(material,mesh);else this.rejected.add(material)}});scene.traverse(mesh=>{if(!mesh.isMesh||mesh.userData.ambient||!this.materials.has(mesh.material))return;const geometry=mesh.geometry;if(!geometry.getAttribute("ambWindBase")){if(!geometry.boundingBox)geometry.computeBoundingBox();const g=geometry.boundingBox;const rooted=mesh.isInstancedMesh||g.min.y>-.6&&g.min.y<2.5&&g.max.x-g.min.x<24&&g.max.z-g.min.z<24;const count=geometry.attributes.position.count;const base=new Float32Array(count);let value=ROOTED;if(!rooted){box.copy(g).applyMatrix4(mesh.matrixWorld);value=box.min.y}base.fill(value);geometry.setAttribute("ambWindBase",new THREE.BufferAttribute(base,1))}if(!this.meshes.has(mesh)){this.meshes.add(mesh);this.meshList.push(mesh)}});for(let i=this.meshList.length-1;i>=0;i--){const mesh=this.meshList[i];let attached=false;for(let p=mesh;p;p=p.parent)if(p===scene){attached=true;break}if(!attached){this.meshes.delete(mesh);this.meshList.splice(i,1)}}this.waters.length=0;const seen=new Set;scene.traverse(mesh=>{const material=mesh.material;if(!mesh.isMesh||Array.isArray(material)||seen.has(material))return;if(!/^water_(pool|pond)$/.test(mesh.userData.mat??material?.name??"")||!material.normalScale)return;seen.add(material);material.userData.ambientNormalScale??=material.normalScale.x;this.waters.push({material,base:material.userData.ambientNormalScale})})}update(frame){const obstacles=this.ctx.obstacles;if(this.seenVersion!==obstacles.version||this.seenVersion===-1){this.seenVersion=obstacles.version;if(this.materials.size)this._collect()}const u=this.uniforms;u.ambWindTime.value=frame.time;this.travel=(this.travel+frame.wind.speed*frame.dt)%GUST_WRAP;u.ambWindTravel.value=this.travel;const w=u.ambWind.value;w.x=frame.wind.dirX;w.y=frame.wind.dirZ;w.z=frame.wind.strength;w.w=this.enabled&&frame.motion?1:0;u.ambWindFlutter.value=frame.lowTier?0:1;for(let i=0;i<this.waters.length;i++){const water=this.waters[i];water.material.normalScale.setScalar(water.base*(.9+.22*frame.wind.gust*w.w))}if(frame.frame%6===0){let visible=0;if(w.w>0&&this.meshList.length){const camera=frame.camera;this._pm.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);this._frustum.setFromProjectionMatrix(this._pm);for(let i=0;i<this.meshList.length;i++){const mesh=this.meshList[i];if(!mesh.visible)continue;let shown=true;for(let p=mesh.parent;p;p=p.parent)if(!p.visible){shown=false;break}if(!shown)continue;const sphere=this._sphere;if(mesh.isInstancedMesh){if(!mesh.boundingSphere)mesh.computeBoundingSphere();sphere.copy(mesh.boundingSphere)}else{if(!mesh.geometry.boundingSphere)mesh.geometry.computeBoundingSphere();sphere.copy(mesh.geometry.boundingSphere)}sphere.applyMatrix4(mesh.matrixWorld);if(!this._frustum.intersectsSphere(sphere))continue;if(sphere.center.distanceTo(frame.cameraPosition)-sphere.radius>260)continue;visible++}}this.visible=visible}this.animating=this.enabled&&frame.motion===1&&!frame.indoor&&this.visible>0}setQuality(lowTier){this.uniforms.ambWindFlutter.value=lowTier?0:1}setEnabled(on){this.enabled=!!on;if(!this.enabled)this.uniforms.ambWind.value.w=0}info(){const kinds=[0,0,0];for(const kind of this.materials.values())kinds[kind]++;return{materials:this.materials.size,trunk:kinds[0],leaves:kinds[1],blades:kinds[2],meshes:this.meshList.length,onScreen:this.visible,waters:this.waters.length,patchErrors:this.patchErrors,names:[...this.materials.keys()].map(m=>m.name).slice(0,24)}}dispose(){this.uniforms.ambWind.value.w=0;for(const water of this.waters)water.material.normalScale.setScalar(water.base);this.meshList.length=0;this.meshes.clear()}}
