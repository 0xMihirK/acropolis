import*as THREE from"three";import{FullScreenQuad}from"three/addons/postprocessing/Pass.js";import{atmosphereUniforms,HAZE_GLSL,updateAtmosphere}from"./atmosphere.js";import{GRADE_GLSL,gradeUniforms,updateGrade}from"./render/grade.js";function makeDenoiser(){return new FullScreenQuad(new THREE.ShaderMaterial({uniforms:{radiance:new THREE.Uniform(null),albedoGuide:new THREE.Uniform(null),normalGuide:new THREE.Uniform(null),depthGuide:new THREE.Uniform(null),stride:new THREE.Uniform(new THREE.Vector2),near:new THREE.Uniform(.1),far:new THREE.Uniform(6e3),range:new THREE.Uniform(.5)},depthTest:false,depthWrite:false,toneMapped:false,vertexShader:"varying vec2 sampleUV; void main() { sampleUV = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
      #include <packing>
      uniform sampler2D radiance, albedoGuide, normalGuide, depthGuide;
      uniform vec2 stride;
      uniform float near, far, range;
      varying vec2 sampleUV;
      float lightLevel(vec3 color) {
        return dot(max(color, 0.0), vec3(0.2126, 0.7152, 0.0722));
      }
      void main() {
        float depth = texture2D(depthGuide, sampleUV).r;
        vec3 center = texture2D(radiance, sampleUV).rgb;
        if (depth >= 1.0) { gl_FragColor = vec4(center, 1.0); return; }
        float viewZ = perspectiveDepthToViewZ(depth, near, far);
        vec3 albedo = texture2D(albedoGuide, sampleUV).rgb;
        vec4 normalSample = texture2D(normalGuide, sampleUV);
        vec3 normal = normalize(normalSample.rgb * 2.0 - 1.0);
        float glass = smoothstep(0.65, 0.96, normalSample.a);
        vec3 total = center;
        float sum = 1.0;
        vec3 compatible = vec3(0.0);
        float compatibleWeight = 0.0;
        float centerLog = log2(1.0 + lightLevel(center));
        for (int y = -2; y <= 2; ++y) {
          for (int x = -2; x <= 2; ++x) {
            if (x == 0 && y == 0) continue;
            vec2 tap = vec2(float(x), float(y));
            vec2 uv = sampleUV + tap * stride * mix(1.0, 1.36, glass);
            float otherDepth = texture2D(depthGuide, uv).r;
            if (otherDepth >= 1.0) continue;
            vec3 otherAlbedo = texture2D(albedoGuide, uv).rgb;
            vec4 otherSample = texture2D(normalGuide, uv);
            vec3 otherNormal = normalize(otherSample.rgb * 2.0 - 1.0);
            float otherZ = perspectiveDepthToViewZ(otherDepth, near, far);
            vec3 light = texture2D(radiance, uv).rgb;
            float w = exp(-0.32 * dot(tap, tap)
              - 18.0 * length(albedo - otherAlbedo)
              - 3.8 * abs(viewZ - otherZ) / max(0.65, -0.075 * viewZ)
              - 6.0 * abs(normalSample.a - otherSample.a));
            w *= pow(max(0.0, dot(normal, otherNormal)), 32.0);
            compatible += w * light;
            compatibleWeight += w;
            w *= exp(-range * mix(1.0, 0.62, glass) * abs(centerLog - log2(1.0 + lightLevel(light))));
            total += w * light;
            sum += w;
          }
        }
        vec3 filtered = total / sum;
        vec3 neighbours = compatible / max(0.0001, compatibleWeight);
        // Through several lites, rare bright transport paths make isolated hot
        // pixels. Reject them conservatively within the same pane and depth.
        float over = lightLevel(filtered) - 2.3 * lightLevel(neighbours);
        float hot = glass * smoothstep(2.0, 5.0, compatibleWeight) * smoothstep(0.035, 0.33, over);
        gl_FragColor = vec4(mix(filtered, neighbours, 0.72 * hot), 1.0);
      }`}))}function makeDisplay(){const haze=atmosphereUniforms();const material=new THREE.ShaderMaterial({uniforms:{...haze,...gradeUniforms(),image:new THREE.Uniform(null),depthMap:new THREE.Uniform(null),viewGain:new THREE.Uniform(new THREE.Vector3(1,1,1))},depthTest:false,depthWrite:false,toneMapped:false,vertexShader:"varying vec2 uvVertex; void main() { uvVertex = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
      uniform sampler2D image;
      uniform sampler2D depthMap;
      uniform vec3 viewGain;
      varying vec2 uvVertex;
      #include <common>
      ${HAZE_GLSL}
      ${GRADE_GLSL}
      void main() {
        vec3 radiance = texture2D(image, uvVertex).rgb;
        radiance = acropolisAerial(radiance, uvVertex, texture2D(depthMap, uvVertex).x);
        // The same display transform as the raster view (render/grade.js), so both modes share one look.
        vec3 color = acropolisGrade(radiance * viewGain);
        gl_FragColor = vec4(mix(12.92 * color, 1.055 * pow(color, vec3(1.0 / 2.4)) - 0.055,
          step(vec3(0.0031308), color)), 1.0);
      }`});return new FullScreenQuad(material)}export function pathTracingSupport(renderer){const gl=renderer.getContext();const isGL2=typeof WebGL2RenderingContext!=="undefined"&&gl instanceof WebGL2RenderingContext;if(!isGL2)return{ok:false,reason:"WebGL 2 is not available in this browser."};const ext=renderer.extensions;if(!ext.has("EXT_color_buffer_float"))return{ok:false,reason:"This GPU/browser cannot render to float textures (EXT_color_buffer_float)."};if(!ext.has("OES_texture_float_linear"))return{ok:false,reason:"This GPU/browser cannot filter float textures (OES_texture_float_linear)."};return{ok:true}}export class PathTracer{static async create(renderer,pixelRatio){const[mod,simplifier]=await Promise.all([import("three-gpu-pathtracer"),import("meshoptimizer/meshopt_simplifier.module.js").then(async({MeshoptSimplifier})=>{if(!MeshoptSimplifier.supported)return null;await MeshoptSimplifier.ready;return MeshoptSimplifier}).catch(()=>null)]);const path=new PathTracer(renderer,mod,pixelRatio);path.simplifier=simplifier;return path}constructor(renderer,mod,pixelRatio=renderer.getPixelRatio()){this.renderer=renderer;this.viewGain=new THREE.Vector3(1,1,1);this.pixelRatio=pixelRatio;const warn=console.warn;console.warn=()=>{};try{this.pt=new mod.WebGLPathTracer(renderer)}finally{console.warn=warn}const pt=this.pt;pt.bounces=5;pt.transmissiveBounces=15;pt.filterGlossyFactor=.4;pt.multipleImportanceSampling=true;pt.minSamples=1;pt.renderDelay=0;pt.fadeDuration=0;pt.dynamicLowRes=false;pt.renderScale=pixelRatio/renderer.getPixelRatio();pt.rasterizeScene=false;pt.tiles.set(2,2);pt.textureSize.set(512,512);this.camera=new mod.PhysicalCamera(45,1,.25,6e3);this.camera.fStop=11;this.camera.apertureBlades=6;this.ready=false;this.guideMaterials=new Map;this.alphaTargets=new Map;this.alphaQuad=new FullScreenQuad(new THREE.ShaderMaterial({uniforms:{source:new THREE.Uniform(null),singleChannel:new THREE.Uniform(false)},depthTest:false,depthWrite:false,toneMapped:false,vertexShader:"varying vec2 texel; void main() { texel = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D source;
        uniform bool singleChannel;
        varying vec2 texel;
        void main() {
          vec2 rg = texture2D(source, texel).rg;
          gl_FragColor = vec4(vec3(singleChannel ? rg.r : rg.g), 1.0);
        }`}));this.guides=new THREE.WebGLRenderTarget(1,1,{count:2,depthTexture:new THREE.DepthTexture(1,1,THREE.UnsignedIntType)});this.filtered=new THREE.WebGLRenderTarget(1,1,{depthBuffer:false,type:THREE.HalfFloatType,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});this.denoise=makeDenoiser();this.display=makeDisplay();this.needsGuides=true;this.lastFiltered=-1;pt.renderToCanvasCallback=target=>this.renderDisplay(target);pt.rasterizeSceneCallback=()=>{}}syncCamera(src,focusDistance){const c=this.camera;c.position.copy(src.position);c.quaternion.copy(src.quaternion);c.fov=src.fov;c.aspect=src.aspect;c.near=src.near;c.far=src.far;c.zoom=src.zoom;c.filmGauge=src.filmGauge;c.view=src.view?{...src.view}:null;c.focusDistance=Math.max(1,focusDistance);c.updateProjectionMatrix();c.updateMatrixWorld()}build(scene,profile,sun,guideScene=scene){this.guideScene=guideScene;this.profile=profile;this.sun=sun.clone();const maps=new Set;let triangles=0;scene.traverseVisible(object=>{if(!object.isMesh)return;triangles+=(object.geometry.index?.count??object.geometry.getAttribute("position").count)/3;const materials=Array.isArray(object.material)?object.material:[object.material];for(const material of materials){for(const value of Object.values(material))if(value?.isTexture)maps.add(value)}});const heavy=triangles>25e5;this.pt.tiles.set(heavy?3:2,heavy?3:2);this.pt.renderScale=this.pixelRatio/this.renderer.getPixelRatio();const res=maps.size>160?256:maps.size>105?384:512;this.pt.textureSize.set(res,res);this.pt.setScene(scene,this.camera);this.needsGuides=true;this.lastFiltered=-1;this.ready=true}updateCamera(){this.pt.updateCamera();this.needsGuides=true;this.lastFiltered=-1}reset(){this.pt.reset();this.needsGuides=true;this.lastFiltered=-1}render(){if(this.ready&&this.samples<512)this.pt.renderSample()}scalarMap(source){if(!source)return null;if(!this.alphaTargets.has(source)){const w=Math.max(1,Math.min(512,source.image?.width||512));const h=Math.max(1,Math.min(512,source.image?.height||512));const target=new THREE.WebGLRenderTarget(w,h,{depthBuffer:false});const tex=target.texture;tex.offset.copy(source.offset);tex.repeat.copy(source.repeat);tex.center.copy(source.center);tex.rotation=source.rotation;tex.wrapS=source.wrapS;tex.wrapT=source.wrapT;tex.matrix.copy(source.matrix);tex.matrixAutoUpdate=source.matrixAutoUpdate;const previous=this.renderer.getRenderTarget();this.alphaQuad.material.uniforms.source.value=source;this.alphaQuad.material.uniforms.singleChannel.value=source.format===THREE.RedFormat;try{this.renderer.setRenderTarget(target);this.alphaQuad.render(this.renderer)}finally{this.renderer.setRenderTarget(previous)}this.alphaTargets.set(source,target)}return this.alphaTargets.get(source).texture}guideMaterial(source){if(!this.guideMaterials.has(source)){const guide=new THREE.MeshStandardMaterial({side:source.side,color:source.color??16777215,map:source.map,normalMap:source.normalMap,vertexColors:source.vertexColors,alphaMap:source.alphaMap,clippingPlanes:source.clippingPlanes,opacity:source.opacity,toneMapped:false,alphaTest:source.alphaTest||(source.transparent&&source.alphaMap?.35:0)});if(source.normalScale)guide.normalScale.copy(source.normalScale);const transmission=Math.min(1,Math.max(0,source.transmission||0)).toFixed(3);guide.onBeforeCompile=shader=>{shader.fragmentShader="layout(location = 1) out highp vec4 guideNormal;\n"+shader.fragmentShader;shader.fragmentShader=shader.fragmentShader.replace("#include <opaque_fragment>",`
          gl_FragColor = vec4(diffuseColor.rgb, 1.0);
          guideNormal = vec4(normal * 0.5 + 0.5, ${transmission});
          return;
        `)};guide.customProgramCacheKey=()=>"trace-guide|"+transmission;this.guideMaterials.set(source,guide)}return this.guideMaterials.get(source)}renderGuides(w,h){if(!this.needsGuides&&this.guides.width===w&&this.guides.height===h)return;const renderer=this.renderer;this.guides.setSize(w,h);const previous=renderer.getRenderTarget(),auto=renderer.autoClear;const scene=this.guideScene;const background=scene.background;const shadowMapEnabled=renderer.shadowMap.enabled;const swaps=[];const hidden=[];scene.traverseVisible(object=>{if(!object.isMesh)return;if(object.userData.hoverOverlay){hidden.push(object);object.visible=false;return}swaps.push([object,object.material]);object.material=Array.isArray(object.material)?object.material.map(m=>this.guideMaterial(m)):this.guideMaterial(object.material)});try{scene.background=null;renderer.shadowMap.enabled=false;renderer.autoClear=true;renderer.setRenderTarget(this.guides);renderer.render(scene,this.camera);this.needsGuides=false}finally{for(const[object,material]of swaps)object.material=material;for(const object of hidden)object.visible=true;scene.background=background;renderer.shadowMap.enabled=shadowMapEnabled;renderer.setRenderTarget(previous);renderer.autoClear=auto}}renderDisplay(target,capture=false){const renderer=this.renderer;const previous=renderer.getRenderTarget(),auto=renderer.autoClear;renderer.autoClear=false;try{const progress=this.samples;const samples=Math.floor(progress+1e-6);if(!samples)return;this.renderGuides(target.width,target.height);const interval=samples<16?2:samples<64?4:12;const complete=Math.abs(progress-samples)<1e-6;const changedSize=this.filtered.width!==target.width||this.filtered.height!==target.height;const checkpoint=samples%64===0;if(this.lastFiltered<0||changedSize||complete&&samples!==this.lastFiltered&&(capture||checkpoint||samples>=this.lastFiltered+interval)){this.filtered.setSize(target.width,target.height);const filter=this.denoise.material.uniforms;filter.radiance.value=target.texture;filter.albedoGuide.value=this.guides.textures[0];filter.normalGuide.value=this.guides.textures[1];filter.depthGuide.value=this.guides.depthTexture;filter.near.value=this.camera.near;filter.far.value=this.camera.far;filter.range.value=samples<16?1.25:samples<96?2.5:4.3;const step=samples<64?1.75:samples<256?1.25:1;filter.stride.value.set(step/target.width,step/target.height);renderer.setRenderTarget(this.filtered);this.denoise.render(renderer);this.lastFiltered=samples}renderer.setRenderTarget(previous);const uniforms=this.display.material.uniforms;uniforms.image.value=this.filtered.texture;uniforms.depthMap.value=this.guides.depthTexture;uniforms.viewGain.value.copy(this.viewGain);updateGrade(uniforms);updateAtmosphere(uniforms,this.camera,this.profile,this.sun);this.display.render(renderer)}finally{renderer.setRenderTarget(previous);renderer.autoClear=auto}}get samples(){return this.pt.samples}get compiling(){return this.pt.isCompiling}capture(width,height){const renderer=this.renderer;const target=new THREE.WebGLRenderTarget(width,height,{depthBuffer:false});const previous=renderer.getRenderTarget();try{renderer.setRenderTarget(target);this.renderDisplay(this.pt.target,true);const pixels=new Uint8Array(width*height*4);renderer.readRenderTargetPixels(target,0,0,width,height,pixels);const output=document.createElement("canvas");output.width=width;output.height=height;const context=output.getContext("2d");const screen=context.createImageData(width,height);const stride=width*4;for(let y=0;y<height;y++){screen.data.set(pixels.subarray(y*stride,(y+1)*stride),(height-y-1)*stride)}context.putImageData(screen,0,0);return output.toDataURL("image/png")}finally{renderer.setRenderTarget(previous);target.dispose()}}dispose(){for(const material of this.guideMaterials.values())material.dispose();for(const target of this.alphaTargets.values())target.dispose();this.alphaQuad.material.dispose();this.alphaQuad.dispose();this.guides.dispose();this.filtered.dispose();this.denoise.material.dispose();this.denoise.dispose();this.display.material.dispose();this.display.dispose();this.pt.dispose()}}
