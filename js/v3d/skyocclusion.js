import*as THREE from"three";const SIZE=1024;export class SkyOcclusion{constructor(renderer){this.renderer=renderer;this.target=new THREE.WebGLRenderTarget(SIZE,SIZE,{format:THREE.RedFormat,depthBuffer:true,depthTexture:new THREE.DepthTexture(SIZE,SIZE,THREE.UnsignedIntType)});this.target.depthTexture.minFilter=this.target.depthTexture.magFilter=THREE.NearestFilter;this.camera=new THREE.OrthographicCamera(-1,1,1,-1,.5,100);this.camera.up.set(0,0,-1);this.scene=new THREE.Scene;this.scene.overrideMaterial=new THREE.MeshBasicMaterial({colorWrite:false});this.uniforms={skyOccMap:new THREE.Uniform(this.target.depthTexture),skyOccBounds:new THREE.Uniform(new THREE.Vector4(0,0,1,1)),skyOccHeight:new THREE.Uniform(new THREE.Vector2(0,1)),skyOccStrength:new THREE.Uniform(0)};this.ready=false;this.patched=new WeakSet}render(root,box,skip){const margin=4;const size=box.getSize(new THREE.Vector3);const span=Math.max(size.x,size.z)+2*margin;const cx=(box.min.x+box.max.x)/2,cz=(box.min.z+box.max.z)/2;const top=box.max.y+2;const cam=this.camera;cam.left=-span/2;cam.right=span/2;cam.top=span/2;cam.bottom=-span/2;cam.near=.5;cam.far=top-box.min.y+4;cam.position.set(cx,top+.5,cz);cam.lookAt(cx,box.min.y,cz);cam.updateProjectionMatrix();cam.updateMatrixWorld();const hidden=[];root.traverse(object=>{const hooked=object.onBeforeRender!==THREE.Object3D.prototype.onBeforeRender;if(object.visible&&(object.isMesh||object.isLine||object.isPoints||object.isSprite)&&(!object.isMesh||hooked||skip(object))){object.visible=false;hidden.push(object)}});const parent=root.parent;const renderer=this.renderer;const previousTarget=renderer.getRenderTarget();const previousClipping=renderer.localClippingEnabled;renderer.localClippingEnabled=false;this.scene.add(root);renderer.setRenderTarget(this.target);renderer.clear(true,true,true);renderer.render(this.scene,cam);renderer.setRenderTarget(previousTarget);renderer.localClippingEnabled=previousClipping;parent?parent.add(root):this.scene.remove(root);for(const object of hidden)object.visible=true;this.uniforms.skyOccBounds.value.set(cx-span/2,cz-span/2,1/span,1/span);this.uniforms.skyOccHeight.value.set(cam.position.y-cam.near,cam.far-cam.near);this.ready=true}install(material){if(!material?.isMeshStandardMaterial||this.patched.has(material))return;this.patched.add(material);const original=material.onBeforeCompile;const key=material.customProgramCacheKey();material.customProgramCacheKey=()=>key+"|sky-occlusion";const uniforms=this.uniforms;material.onBeforeCompile=function(shader,renderer){original.call(this,shader,renderer);Object.assign(shader.uniforms,uniforms);shader.fragmentShader=shader.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D skyOccMap;
        uniform vec4 skyOccBounds;
        uniform vec2 skyOccHeight;
        uniform float skyOccStrength;
      `).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        if (skyOccStrength > 0.0) {
          vec3 occPoint = cameraPosition - transpose(mat3(viewMatrix)) * vViewPosition;
          vec3 occNormal = normalize(transpose(mat3(viewMatrix)) * normal);
          // Look 1.8 m in front of the surface: an open façade then samples clear sky, a shopfront under a
          // deeper overhang (or a room behind glass) still finds the building above it.
          vec3 occProbe = occPoint + occNormal * 1.8;
          vec2 occUV = vec2((occProbe.x - skyOccBounds.x) * skyOccBounds.z, 1.0 - (occProbe.z - skyOccBounds.y) * skyOccBounds.w);
          if (all(greaterThan(occUV, vec2(0.0))) && all(lessThan(occUV, vec2(1.0)))) {
            float covered = 0.0;
            for (int i = -1; i <= 1; i++) {
              for (int j = -1; j <= 1; j++) {
                vec2 tap = occUV + vec2(float(i), float(j)) * 0.9 * skyOccBounds.zw;
                float depth = texture2D(skyOccMap, tap).r;
                float roof = skyOccHeight.x - depth * skyOccHeight.y;
                covered += depth < 0.9999 ? smoothstep(0.25, 1.1, roof - occProbe.y) : 0.0;
              }
            }
            covered /= 9.0;
            // A soffit faces the ground bounce, not the sky: it keeps a little more of its light.
            float reach = skyOccStrength * mix(1.0, 0.8, max(-occNormal.y, 0.0));
            float visible = 1.0 - reach * covered;
            reflectedLight.indirectDiffuse *= visible;
            reflectedLight.indirectSpecular *= mix(1.0, visible, 0.85);
          }
        }
      `)};material.needsUpdate=true}setStrength(value){this.uniforms.skyOccStrength.value=this.ready?value:0}dispose(){this.target.depthTexture?.dispose();this.target.dispose();this.scene.overrideMaterial.dispose()}}
