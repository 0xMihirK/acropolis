import*as THREE from"three";import{Reflector}from"three/addons/objects/Reflector.js";export function useLiveWater(mesh){const m=mesh.material;if(!m?.isMeshPhysicalMaterial)return;if(m.transmission>0){const trace=m.clone();m.transmission=0;m.transparent=true;m.depthWrite=false;m.side=THREE.FrontSide;const pond=mesh.userData.mat==="water_pond";m.color.copy(m.attenuationColor).multiplyScalar(pond?.34:.25);m.opacity=pond?.62:.54;const prior=m.onBeforeCompile,key=m.customProgramCacheKey();m.customProgramCacheKey=()=>key+"|live-water";m.onBeforeCompile=function(shader,renderer){prior.call(this,shader,renderer);shader.fragmentShader=shader.fragmentShader.replace("#include <opaque_fragment>",`
        float grazing = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 5.0);
        diffuseColor.a = mix(diffuseColor.a, 1.0, grazing);
        outgoingLight += totalSpecular * (1.0 / diffuseColor.a - 1.0);
        #include <opaque_fragment>
      `)};traceWater.set(m,trace)}mesh.userData.traceMaterial=traceWater.get(m)}const traceWater=new WeakMap;function readBasinDepth(surface,liners,box){const size=box.getSize(new THREE.Vector3);const width=Math.max(8,Math.min(96,Math.ceil(size.x*6)));const height=Math.max(8,Math.min(96,Math.ceil(size.z*6)));const samples=new Uint16Array(width*height);const ray=new THREE.Raycaster(new THREE.Vector3,new THREE.Vector3(0,-1,0),0,4);ray.firstHitOnly=true;const fallback=surface.material.thickness||Math.max(.25,size.y);for(let z=0;z<height;z++){for(let x=0;x<width;x++){ray.ray.origin.set(box.min.x+(x+.5)*size.x/width,box.max.y+.025,box.min.z+(z+.5)*size.z/height);const top=ray.intersectObject(surface,false)[0];if(!top||box.max.y-top.point.y>.08)continue;ray.ray.origin.y=top.point.y-.008;const bottom=ray.intersectObjects(liners,false)[0];const depth=bottom?Math.max(.035,top.point.y-bottom.point.y):fallback;samples[z*width+x]=THREE.DataUtils.toHalfFloat(depth)}}const map=new THREE.DataTexture(samples,width,height,THREE.RedFormat,THREE.HalfFloatType);map.minFilter=map.magFilter=THREE.LinearFilter;map.needsUpdate=true;return map}export class PoolRendering{constructor(surface,liners,environment){this.environment=environment;this.surface=surface;this.phase=new THREE.Uniform(0);this.lamps=new THREE.Uniform(0);const box=new THREE.Box3().setFromObject(surface);const size=box.getSize(new THREE.Vector3);this.waterLevel=new THREE.Uniform(box.max.y);this.depth=new THREE.Uniform(readBasinDepth(surface,liners,box));this.bounds=new THREE.Uniform(new THREE.Vector4(box.min.x,box.min.z,1/size.x,1/size.z));this.center=box.getCenter(new THREE.Vector3);this.reflection=new THREE.Uniform(null);this.project=new THREE.Uniform(new THREE.Matrix4);this.useReflection=new THREE.Uniform(false);const material=this.material=surface.material.clone();material.color.setRGB(.96,.99,.98);material.ior=1.333;material.transmission=1;material.roughness=.031;material.thickness=Math.max(.2,surface.material.thickness||size.y);material.attenuationColor.setRGB(.075,.66,.62);material.attenuationDistance=.82;material.normalScale.setScalar(.72);material.clearcoat=0;material.envMapIntensity=.92;surface.material=surface.userData.baseMaterial=material;material.onBeforeCompile=shader=>{this.bind(shader);Object.assign(shader.uniforms,{deckImage:this.reflection,deckProjection:this.project,reflectDeck:this.useReflection});shader.fragmentShader=`
        uniform sampler2D deckImage;
        uniform mat4 deckProjection;
        uniform bool reflectDeck;
      `+shader.fragmentShader;shader.fragmentShader=shader.fragmentShader.replace("#include <normal_fragment_maps>",THREE.ShaderChunk.normal_fragment_maps.replace("vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;",`vec2 u = vNormalMapUv;
          vec3 a = texture2D(normalMap, u + poolPhase * vec2(0.017, 0.011)).xyz * 2.0 - 1.0;
          vec3 b = texture2D(normalMap, mat2(0.60,-0.80,0.80,0.60) * u * 1.72
            + poolPhase * vec2(-0.012, 0.016)).xyz * 2.0 - 1.0;
          vec3 mapN = normalize(vec3(a.xy + 0.58 * vec2(-b.y, b.x), a.z));`));shader.fragmentShader=shader.fragmentShader.replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        vec3 waterNormal = transpose(mat3(viewMatrix)) * normal;
        vec3 waterPoint = cameraPosition - transpose(mat3(viewMatrix)) * vViewPosition;
        vec2 basinUV = (waterPoint.xz - poolBounds.xy) * poolBounds.zw;
        float pathM = texture2D(poolDepth, basinUV).r;
        vec2 pathXZ = waterPoint.xz + waterNormal.xz * min(pathM, 1.4) * 0.65;
        float scatter = poolWash(pathXZ) * smoothstep(0.0, 0.6, waterNormal.y);
        totalEmissiveRadiance += poolLamps * vec3(0.036, 0.129, 0.165) * scatter
          * clamp(1.0 + 2.1 * dot(waterNormal.xz, vec2(0.72, 0.69)), 0.24, 1.65);
      `);shader.fragmentShader=shader.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        if (reflectDeck && waterNormal.y > 0.5) {
          vec3 viewRay = normalize(waterPoint - cameraPosition);
          vec3 reflected = reflect(viewRay, waterNormal);
          vec4 imagePoint = deckProjection * vec4(waterPoint + 6.5 * reflected, 1.);
          vec2 uvDeck = imagePoint.xy / max(imagePoint.w, 0.001);
          vec2 border = min(uvDeck, 1. - uvDeck);
          float inFrame = smoothstep(0., 0.05, min(border.x, border.y));
          float cosine = clamp(dot(-viewRay, waterNormal), 0., 1.);
          float fresnel = 0.02037 + 0.97963 * pow(1. - cosine, 5.);
          vec3 deck = texture2D(deckImage, uvDeck).rgb;
          reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, deck * fresnel, inFrame);
        }
      `)};material.customProgramCacheKey=()=>"acropolis-pool-surface";this.liners=new Map;for(const mesh of liners){const source=mesh.material;if(!this.liners.has(source)){const liner=source.clone();const compile=source.onBeforeCompile;const programKey=source.customProgramCacheKey();liner.onBeforeCompile=(shader,renderer)=>{compile.call(liner,shader,renderer);this.bind(shader);shader.fragmentShader=shader.fragmentShader.replace("#include <lights_fragment_end>",`
            #include <lights_fragment_end>
            vec3 wetPoint = cameraPosition - transpose(mat3(viewMatrix)) * vViewPosition;
            vec2 wetUV = (wetPoint.xz - poolBounds.xy) * poolBounds.zw;
            if (all(greaterThan(wetUV, vec2(0.0))) && all(lessThan(wetUV, vec2(1.0)))) {
              float wetDepth = texture2D(poolDepth, wetUV).r;
              vec2 wave = wetPoint.xz * vec2(22.0, 26.0);
              float a = sin(wave.x + wave.y * 0.67 + 1.35 * sin(wave.y * 0.48 + poolPhase * 0.82));
              float b = sin(wave.y - wave.x * 0.81 + 1.5 * sin(wave.x * 0.56 - poolPhase * 0.61)
                + 0.45 * sin(wave.y * 0.31 + wave.x * 0.17));
              float ridge = 1.0 - min(abs(a), abs(b));
              float contrast = 1.0 - smoothstep(0.22, 0.85, max(length(dFdx(wave)), length(dFdy(wave))));
              float caustic = smoothstep(0.81, 0.99, ridge) * contrast * smoothstep(0.03, 0.12, wetDepth);
              // The submerged return loses red and green with depth. Keep the shallow ledge legible.
              float depthM = min(wetDepth, max(0.0, poolWaterLevel - wetPoint.y));
              vec3 transmission = exp(-depthM * vec3(0.95, 0.50, 0.24));
              reflectedLight.directDiffuse *= transmission * (1.0 + 0.42 * exp(-0.6 * wetDepth) * caustic);
              reflectedLight.indirectDiffuse *= transmission;
              float wash = poolWash(wetPoint.xz);
              totalEmissiveRadiance += poolLamps * vec3(0.115, 0.36, 0.39) * wash * (0.55 + 0.92 * caustic)
                * smoothstep(0.02, 0.10, wetDepth);
            }
          `)};liner.customProgramCacheKey=()=>programKey+"|pool-caustics";this.liners.set(source,liner)}mesh.material=mesh.userData.baseMaterial=this.liners.get(source)}}bind(shader){Object.assign(shader.uniforms,{poolDepth:this.depth,poolBounds:this.bounds,poolPhase:this.phase,poolLamps:this.lamps,poolWaterLevel:this.waterLevel});shader.fragmentShader=shader.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D poolDepth;
      uniform vec4 poolBounds;
      uniform float poolPhase;
      uniform float poolLamps;
      uniform float poolWaterLevel;
      float poolWash(vec2 point) {
        float column = clamp(floor((point.x - 7.629) / 1.86 + 0.5), 0.0, 6.0);
        float x = point.x - (7.629 + 1.86 * column);
        float edge = abs(abs(point.y + 69.917) - 2.777);
        // A small point source close to the wall widens into a soft pool.
        // The inverse-square falloff and overlap leave a dim central band.
        float cone = exp(-x*x / (0.027 + edge*edge*0.50));
        float broad = exp(-edge*edge*0.36);
        float lens = exp(-x*x*81.0 - edge*edge*44.0);
        return 0.083 + 0.15*broad + 1.55*cone / (1.0 + edge*edge*3.2) + 3.2*lens;
      }
    `)}setLamps(amount){this.lamps.value=THREE.MathUtils.clamp(amount,0,1)}reflect(renderer,scene,camera,enabled,key,lowTier){this.useReflection.value=false;if(!enabled||camera.position.y<=this.waterLevel.value+.03||camera.position.distanceToSquared(this.center)>32**2||!this.surface.visible)return;if(!this.mirror){const size=lowTier?320:640;this.mirror=new Reflector(new THREE.BufferGeometry,{textureWidth:size,textureHeight:size,multisample:0,clipBias:1e-4});this.mirror.matrixWorld.makeRotationX(-Math.PI/2).setPosition(0,this.waterLevel.value,0);this.inverse=this.mirror.matrixWorld.clone().invert();this.pose=new THREE.Matrix4;this.projection=new THREE.Matrix4;this.reflection.value=this.mirror.getRenderTarget().texture}if(this.key!==key||!this.projection.equals(camera.projectionMatrix)||this.pose.elements.some((n,i)=>Math.abs(n-camera.matrixWorld.elements[i])>1e-7)){this.surface.visible=false;try{this.mirror.onBeforeRender(renderer,scene,camera)}finally{this.surface.visible=true}this.project.value.multiplyMatrices(this.mirror.material.uniforms.textureMatrix.value,this.inverse);this.pose.copy(camera.matrixWorld);this.projection.copy(camera.projectionMatrix);this.key=key}this.useReflection.value=true}update(time){this.phase.value=time;const active=this.environment.active;if(!active)return;const map=active.pmrem.texture;if(this.material.envMap===map)return;this.material.envMap=map}dispose(){this.mirror?.geometry.dispose();this.mirror?.dispose();this.depth.value.dispose();this.material.dispose();for(const material of this.liners.values())material.dispose()}}
