import{ShaderChunk}from"three";export const SOLAR_RADIUS=Math.tan(.53*Math.PI/360);const solarPCSS=`
    float solarPCSS(sampler2D shadowMap, vec2 shadowMapSize, vec3 shadowCoord, vec3 metrics) {
      vec2 texel = 1.0 / shadowMapSize;
      vec2 spread = metrics.xy;
      float depth = shadowCoord.z;
      float blockers = 0.0, depthSum = 0.0;
      float separation = min(85.0, depth * metrics.z);
      vec2 search = max(texel, spread * separation * 0.55);
      const vec2 diagonal = vec2(0.70710678);
      for (int i = 0; i < 5; i++) {
        float x = (i == 0) ? 0.0 : (i < 3 ? 1.0 : -1.0);
        float y = (i == 0) ? 0.0 : (i == 1 || i == 3 ? 1.0 : -1.0);
        float d = texture2D(shadowMap, shadowCoord.xy + vec2(x, y) * diagonal * search).r;
        if (d < depth) { blockers += 1.0; depthSum += d; }
      }
      if (blockers == 0.0) return 1.0;
      float gap = max(0.0, (depth - depthSum / blockers) * metrics.z);
      vec2 radius = max(texel * 0.6, gap * spread);
      float shadow = 0.0;
      float rotation = fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))) * PI2;
      for (int i = 0; i < 8; i++) {
        float phi = rotation + float(i) * 2.399963;
        vec2 offset = radius * vec2(cos(phi), sin(phi)) * sqrt((float(i) + 0.5) / 8.0);
        shadow += step(depth, texture2D(shadowMap, shadowCoord.xy + offset).r);
      }
      return shadow * 0.125;
    }
`;const primaryShadow="directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;";const cascadeShadow=`
  #if defined(SHADOWMAP_TYPE_BASIC) && NUM_DIR_LIGHT_SHADOWS == 2
    #if UNROLLED_LOOP_INDEX == 0
      if (directLight.visible && receiveShadow) {
        vec3 local = vDirectionalShadowCoord[1].xyz / vDirectionalShadowCoord[1].w;
        local.z += directionalLightShadows[1].shadowBias;
        vec2 edges = min(local.xy, 1.0 - local.xy);
        float border = min(edges.x, edges.y);
        float viewDepth = -geometryPosition.z;
        float blend = solarDetailActive * smoothstep(0.015, 0.10, border)
          * (1.0 - smoothstep(solarDetailSplit.x, solarDetailSplit.y, viewDepth));
        if (local.z < 0.0 || local.z > 1.0) blend = 0.0;
        float visibility = 1.0;
        if (blend < 0.999) {
          visibility = getShadow(directionalShadowMap[0], directionalLightShadow.shadowMapSize,
            directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias,
            directionalLightShadow.shadowRadius, vDirectionalShadowCoord[0]);
        }
        if (blend > 0.001) {
          float detail = solarPCSS(directionalShadowMap[1], directionalLightShadows[1].shadowMapSize,
            local, solarDetailMetrics);
          visibility = mix(visibility, detail, blend);
        }
        directLight.color *= visibility;
      }
    #endif
  #else
    ${primaryShadow}
  #endif
`;export function installSolarShadows(material,metrics,detail=null){if(material.userData.solarShadows)return;material.userData.solarShadows=true;const originalCompile=material.onBeforeCompile;const originalKey=material.customProgramCacheKey();material.customProgramCacheKey=()=>originalKey+(detail?"|solar-cascade":"|solar-shadow");material.onBeforeCompile=function(shader,renderer){originalCompile.call(this,shader,renderer);shader.uniforms.solarShadowMetrics=metrics;const chunk=ShaderChunk.shadowmap_pars_fragment.replace(/float depth = texture2D\( shadowMap, shadowCoord.xy \).r;[\s\S]*?#endif/,"shadow = solarPCSS(shadowMap, shadowMapSize, shadowCoord.xyz, solarShadowMetrics);");shader.fragmentShader=shader.fragmentShader.replace("#include <shadowmap_pars_fragment>",`uniform vec3 solarShadowMetrics;
      #if defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_BASIC)
        ${solarPCSS}
      #endif
      ${chunk}`);if(!detail)return;shader.uniforms.solarDetailActive=detail.active;shader.uniforms.solarDetailMetrics=detail.metrics;shader.uniforms.solarDetailSplit=detail.split;shader.fragmentShader=shader.fragmentShader.replace("#include <lights_fragment_begin>",ShaderChunk.lights_fragment_begin.replace(primaryShadow,cascadeShadow));shader.fragmentShader="uniform float solarDetailActive; uniform vec3 solarDetailMetrics; uniform vec2 solarDetailSplit;\n"+shader.fragmentShader}}
