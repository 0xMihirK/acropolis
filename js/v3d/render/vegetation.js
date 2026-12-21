import{ShaderChunk}from"three";const LAWN_LIFT={ctx_lawn_verge:.72};const NOISE=`
  float vegHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vegNoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(vegHash(i), vegHash(i + vec2(1.0, 0.0)), f.x), mix(vegHash(i + vec2(0.0, 1.0)), vegHash(i + vec2(1.0, 1.0)), f.x), f.y);
  }`;const SUN_SHADOW=(()=>{const call=/getShadow\(\s*directionalShadowMap\[\s*i\s*\][^;]*?vDirectionalShadowCoord\[\s*i\s*\]\s*\)/.exec(ShaderChunk.lights_fragment_begin)?.[0];return call?call.replace(/\[\s*i\s*\]/g,"[ 0 ]").replace(/directionalLightShadow\./g,"directionalLightShadows[ 0 ]."):null})();export function vegetationKind(material,name=""){const own=material?.name??"";if(!material?.isMeshStandardMaterial||/flower|bougain|bark|trunk|soil/i.test(own))return null;if(material.userData?.grass)return null;if(/lawn|grass|turf/i.test(own))return"lawn";if(/foliage|leaf|leaves|hedge|shrub/i.test(own)||/foliage|leaf|leaves|crown/i.test(name)&&material.alphaTest>0)return"canopy";return null}export function installVegetation(material,name=""){const kind=vegetationKind(material,name);if(!kind||material.userData.vegetation)return kind;material.userData.vegetation=kind;const lift=kind==="lawn"?LAWN_LIFT[material.name]??.68:1;const priorCompile=material.onBeforeCompile;const priorKey=material.customProgramCacheKey();material.customProgramCacheKey=()=>`${priorKey}|veg-${kind}-${lift}`;material.onBeforeCompile=function(shader,renderer){priorCompile.call(this,shader,renderer);let fragment=shader.fragmentShader.replace("#include <common>",`#include <common>
${NOISE}`);if(kind==="lawn"){fragment=fragment.replace("#include <color_fragment>",`#include <color_fragment>
        {
          vec3 vegWorld = cameraPosition - transpose(mat3(viewMatrix)) * vViewPosition;
          float vegLuma = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)) * ${lift.toFixed(2)};
          float vegMottle = vegNoise(vegWorld.xz * 0.35) * 0.6 + vegNoise(vegWorld.xz * 1.3 + 4.0) * 0.4;
          float vegDry = smoothstep(0.52, 0.80, vegNoise(vegWorld.xz * 0.13 + 1.3) * 0.62 + vegNoise(vegWorld.xz * 0.47 + 5.1) * 0.38);
          vec3 vegTurf = vegLuma * mix(vec3(0.975, 1.07, 0.39), vec3(0.90, 1.08, 0.47), vegMottle);
          vec3 vegStraw = vegLuma * vec3(1.155, 1.01, 0.467) * 1.2;
          diffuseColor.rgb = mix(mix(diffuseColor.rgb * ${lift.toFixed(2)}, vegTurf, 0.85), vegStraw, vegDry * 0.78)
            * (0.86 + 0.28 * vegMottle);
        }`)}else{fragment=fragment.replace("#include <color_fragment>",`#include <color_fragment>
        {
          vec3 vegWorld = cameraPosition - transpose(mat3(viewMatrix)) * vViewPosition;
          float vegLuma = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
          // Recover the dark end of the cutout atlases without lifting highlights.
          vegLuma += .040 * (1.0 - smoothstep(.025, .18, vegLuma));
          // One tone per tree (crowns are 5–9 m across), a finer one per clump of leaves.
          float vegTree = vegNoise(vegWorld.xz * 0.11 + 7.3);
          float vegClump = vegNoise(vegWorld.xz * 0.9 + vegWorld.y * 0.6);
          vec3 vegTint = mix(vec3(0.91, 1.08, 0.50), vec3(0.72, 1.13, 0.57), smoothstep(0.3, 0.8, vegTree));
          diffuseColor.rgb = mix(diffuseColor.rgb, vegLuma * vegTint, 0.92) * (0.43 + 0.19 * vegClump + 0.078 * vegTree);
        }`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        {
          // Dry cutout cards otherwise pick up a pale, sky-coloured sheen even inside a crown.
          reflectedLight.indirectSpecular *= 0.18;
          reflectedLight.directSpecular *= 0.25;
          vec3 vegUp = normalize(transpose(mat3(viewMatrix)) * normal);
          #ifndef USE_LIGHTMAP
          // Leaves that face down or into the crown see leaves, not sky.
          reflectedLight.indirectDiffuse *= 0.61 + 0.39 * smoothstep(-0.7, 0.6, vegUp.y);
          #endif
          #if NUM_DIR_LIGHTS > 0
          // Adjacent leaves and paving scatter some daylight into the crown.
          reflectedLight.indirectDiffuse += directionalLights[ 0 ].color * material.diffuseColor * 0.006;
          // Back-lit leaves: about a quarter of the sun passes through, shifted to yellow-green.
          float vegBack = max(dot(-normal, directionalLights[ 0 ].direction), 0.0);
          if (vegBack > 0.0) {
            float vegLit = 1.0;
            ${SUN_SHADOW?`#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
            vegLit = receiveShadow ? ${SUN_SHADOW} : 1.0;
            #endif`:""}
            reflectedLight.directDiffuse += vegLit * vegBack * directionalLights[ 0 ].color
              * BRDF_Lambert(material.diffuseColor) * vec3(0.26, 0.33, 0.08);
          }
          #endif
        }`)}shader.fragmentShader=fragment};material.needsUpdate=true;return kind}
