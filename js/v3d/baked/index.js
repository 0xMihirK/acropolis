import*as THREE from"three";const phases=["day","golden","night"];export function chartTable(charts){const buckets=[[],[],[],[],[]];charts.forEach(({origin,u,v,tolerance,rect},i)=>{const n=new THREE.Vector3(...u).cross(new THREE.Vector3(...v)).normalize();const group=n.y>.99?0:n.x>.99?1:n.x<-.99?2:n.z>.99?3:n.z<-.99?4:-1;const[a,b,depth]=group===0?[0,2,1]:group<3?[2,1,0]:[0,1,2];if(group<0||!u[a]||!v[b]||u[b]||v[a]||u[depth]||v[depth]){throw new Error("Unsupported light receiver basis")}const zone=i<4?0:i<7?1:2;buckets[group].push([origin[depth],tolerance,zone,0,origin[a],origin[b],u[a],v[b],...rect])});const spans=[];let offset=0;for(const bucket of buckets){spans.push([offset,offset+bucket.length]);offset+=bucket.length}return{data:new Float32Array(buckets.flat(2)),spans}}function project(ranges){const spans=ranges.map(([first,end])=>`ivec2(${first}, ${end})`);return`
    ivec2 span;
    vec3 q;
    if (n.y > .97) { span = ${spans[0]}; q = p.xzy; }
    else if (abs(n.x) > .97) { span = n.x > 0.0 ? ${spans[1]} : ${spans[2]}; q = p.zyx; }
    else if (abs(n.z) > .97) { span = n.z > 0.0 ? ${spans[3]} : ${spans[4]}; q = p; }
    else return vec4(0.0);
    for (int i = span.x; i < span.y; ++i) {
      vec4 plane = cyclesCharts[3*i];
      if (abs(q.z - plane.x) >= plane.y) continue;
      vec4 basis = cyclesCharts[3*i + 1];
      vec2 uv = (q.xy - basis.xy) / basis.zw;
      if (all(lessThanEqual(abs(uv - .5), vec2(.5)))) {
        vec4 r = cyclesCharts[3*i + 2];
        vec2 edge = min(uv, 1.0 - uv) * abs(basis.zw);
        return vec4(r.xy + uv * r.zw, smoothstep(0.0, .16, min(edge.x, edge.y)), plane.z);
      }
    }`}export function installBake(material,charts,uniforms,table=chartTable(charts)){const previous=material.onBeforeCompile,key=material.customProgramCacheKey();material.customProgramCacheKey=()=>key+"|cycles-uv2-v3";material.onBeforeCompile=function(shader,renderer){previous.call(this,shader,renderer);Object.assign(shader.uniforms,uniforms);shader.uniforms.cyclesCharts=new THREE.Uniform(table.data);shader.fragmentShader=shader.fragmentShader.replaceAll("1.0 - bakedIndirect","1.0 - bakedShare").replace("1.0, bakedIndirect)","1.0, bakedShare)").replace("#include <common>",`#include <common>
        #define CYCLES_UV2
        uniform highp sampler2DArray cyclesMap;
        uniform vec3 cyclesMix;
        uniform vec4 cyclesCharts[${charts.length*3}];
        vec4 cyclesUV2(vec3 p, vec3 n) {
          ${project(table.spans)}
          return vec4(0.0);
        }
        vec3 unpackCycles(vec2 uv, float layer) {
          vec3 codes = texture(cyclesMap, vec3(uv.x, 1.0 - uv.y, layer)).rgb;
          return (exp2(14.0 * codes) - 1.0) / 64.0;
        }
        vec3 receiverLight(vec2 uv, float phase, float zone) {
          // All three passes were made with exterior exposure. The viewer adapts
          // inside, where the sunlit court and the lit rooms have different gains.
          vec3 gains = zone > 1.5 ? vec3(7.2, 3.1, .23) : vec3(.81, .46, .40);
          float gain = phase < .5 ? gains.x : phase < 1.5 ? gains.y : gains.z;
          vec3 E = unpackCycles(uv, phase) * gain;
          // Limit spill around point emitters without changing its hue.
          float lum = dot(E, vec3(.2126, .7152, .0722));
          float knee = zone > 1.5 ? .78 : 1.7;
          return E * inversesqrt(1.0 + (lum * lum) / (knee * knee));
        }`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        vec4 uv2Sample = vec4(0.0);
        #ifndef USE_LIGHTMAP
          if (cyclesMix.z > 0.0) {
            uv2Sample = cyclesUV2(cameraPosition - transpose(mat3(viewMatrix)) * vViewPosition,
              normalize(transpose(mat3(viewMatrix)) * nonPerturbedNormal));
          }
        #endif
        float bakedShare = uv2Sample.z * cyclesMix.z;
        vec3 bakedE = vec3(0.0);
        if (bakedShare > 0.0) {
          bakedE = mix(receiverLight(uv2Sample.xy, cyclesMix.x, uv2Sample.w),
                       receiverLight(uv2Sample.xy, cyclesMix.x + 1.0, uv2Sample.w), cyclesMix.y);
          // At 75 mm off a wall a receiver can lie behind panelling or a
          // picture frame. Keep the local lights and contact shadows there.
          float irradiance = dot(bakedE, vec3(.2126, .7152, .0722));
          bakedShare *= smoothstep(.018, .13, irradiance) * (uv2Sample.w > 1.5 ? .29 : .4);
        }
      `).replace("#include <aomap_fragment>",`
        if (bakedShare > 0.0) {
          reflectedLight.indirectDiffuse = mix(reflectedLight.indirectDiffuse,
            bakedE * BRDF_Lambert(material.diffuseColor), bakedShare);
        }
        #include <aomap_fragment>`)};material.needsUpdate=true}const lut=Uint16Array.from({length:256},(_,i)=>THREE.DataUtils.toHalfFloat((2**(14*i/255)-1)/64));async function pixels(url,signal){const response=await fetch(url,{signal});if(!response.ok)throw new Error(String(response.status));const image=await createImageBitmap(await response.blob(),{colorSpaceConversion:"none"});const canvas=document.createElement("canvas");canvas.width=image.width;canvas.height=image.height;const ctx=canvas.getContext("2d");ctx.drawImage(image,0,0);image.close();return ctx.getImageData(0,0,canvas.width,canvas.height)}export class BakedLighting{constructor(meta,base,refresh){this.meta=meta;this.table=chartTable(meta.charts);this.base=base;this.refresh=refresh;this.abort=new AbortController;this.materials=new WeakSet;this.probePosition=new THREE.Vector3;this.upper={};this.uniforms={cyclesMap:new THREE.Uniform(null),cyclesMix:new THREE.Uniform(new THREE.Vector3)};this.phase="day";this.enabled=false}async load(){const images=await Promise.all(phases.map(p=>this.read(p,"irradiance")));if(this.abort.signal.aborted)return;const{width,height}=images[0];const bytes=width*height*4;const data=new Uint8Array(bytes*3);images.forEach((image,i)=>{if(image.width!==width||image.height!==height)throw new Error("Inconsistent lightmap dimensions");data.set(image.data,bytes*i)});const map=new THREE.DataArrayTexture(data,width,height,3);map.minFilter=map.magFilter=THREE.LinearFilter;map.needsUpdate=true;this.uniforms.cyclesMap.value=map;this.refresh()}read(phase,name){return pixels(new URL("baked/"+phase+"-"+name+".webp",this.base),this.abort.signal)}install(mesh){const m=mesh.material;if(!m?.isMeshStandardMaterial||m.transparent||m.lightMap||this.materials.has(m))return;if(!/^(cladding|slab|lawn|roof|wall_ext|wall_int|interior|ramp)$/.test(mesh.userData.category))return;this.materials.add(m);installBake(m,this.meta.charts,this.uniforms,this.table)}update(elevation,enabled){this.enabled=enabled&&!!this.uniforms.cyclesMap.value;if(!this.enabled)this.request=this.upper.request=null;const sunset=elevation<5.5;const t=1-(sunset?THREE.MathUtils.smoothstep(elevation,-6,5.5):THREE.MathUtils.smoothstep(elevation,5.5,35));this.uniforms.cyclesMix.value.set(+sunset,t,+this.enabled);this.phase=phases[+sunset+Math.round(t)]}async panorama(name,phase=this.phase){if(!Object.hasOwn(this.meta.positions,name)||!phases.includes(phase))throw new Error("Unknown bake key");const{data,width,height}=await this.read(phase,name);const hdr=new Uint16Array(data.length);for(let i=0;i<data.length;i++)hdr[i]=i%4===3?15360:lut[data[i]];const texture=new THREE.DataTexture(hdr,width,height,THREE.RGBAFormat,THREE.HalfFloatType);texture.flipY=true;texture.wrapS=THREE.RepeatWrapping;texture.mapping=THREE.EquirectangularReflectionMapping;texture.colorSpace=THREE.LinearSRGBColorSpace;texture.magFilter=texture.minFilter=THREE.LinearFilter;texture.needsUpdate=true;return texture}probeName(position,high,indoor){if(!this.enabled)return null;let nearest=null,distance=4;for(const id of this.meta.stops){const squared=this.probePosition.fromArray(this.meta.positions[id]).distanceToSquared(position);if(squared<distance){nearest=id;distance=squared}}if(nearest||indoor)return nearest;return high?"upper":"street"}probe(camera,high,indoor,pmrem,origin){const name=this.probeName(camera.position,high,indoor);const texture=this.probeTexture(name,pmrem,this);if(texture)origin.fromArray(this.meta.positions[name]);return texture}upperProbe(pmrem,required){return this.probeTexture(required&&this.enabled&&this.phase==="night"?"upper":null,pmrem,this.upper)}probeTexture(name,pmrem,slot){if(!name){slot.request=null;return null}const key=this.phase+"/"+name;if(key!==slot.request?.key){const request=slot.request={key};if(key!==slot.ready){this.panorama(name,this.phase).then(texture=>{try{if(this.abort.signal.aborted||request!==slot.request)return;const next=pmrem.fromEquirectangular(texture);slot.target?.dispose();slot.target=next;slot.ready=key;this.refresh()}finally{texture.dispose()}}).catch(error=>{if(request===slot.request)this.warn(error)})}}return key===slot.ready?slot.target.texture:null}warn(error){if(!this.abort.signal.aborted)console.warn("[cycles] keeping live lighting",error.message)}dispose(){this.abort.abort();this.upper.target?.dispose();this.target?.dispose();this.uniforms.cyclesMap.value?.dispose()}}
