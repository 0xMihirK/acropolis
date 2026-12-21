import*as THREE from"three";import{Effect,BlendFunction}from"postprocessing";import{TUNE}from"./tuning.js";export const GRADE_GLSL=`
uniform vec3 gradeBalance;
uniform vec4 gradeLook; // log contrast, log pivot, display power, saturation

vec3 acropolisAgxCurve(vec3 x) {
  vec3 x2 = x * x;
  vec3 x4 = x2 * x2;
  return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
}

vec3 acropolisGrade(vec3 scene) {
  const mat3 toRec2020 = mat3(
    vec3(0.6274, 0.0691, 0.0164), vec3(0.3293, 0.9195, 0.0880), vec3(0.0433, 0.0113, 0.8956));
  const mat3 fromRec2020 = mat3(
    vec3(1.6605, -0.1246, -0.0182), vec3(-0.5876, 1.1329, -0.1006), vec3(-0.0728, -0.0083, 1.1187));
  const mat3 inset = mat3(
    vec3(0.856627153315983, 0.137318972929847, 0.11189821299995),
    vec3(0.0951212405381588, 0.761241990602591, 0.0767994186031903),
    vec3(0.0482516061458583, 0.101439036467562, 0.811302368396859));
  const mat3 outset = mat3(
    vec3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826),
    vec3(-0.11060664309660323, 1.157823702216272, -0.11060664309660294),
    vec3(-0.016493938717834573, -0.016493938717834257, 1.2519364065950405));
  vec3 color = inset * (toRec2020 * (max(scene, vec3(0.0)) * gradeBalance));
  color = (log2(max(color, vec3(1e-10))) + 12.47393) / 16.5;
  color = (color - gradeLook.y) * gradeLook.x + gradeLook.y;
  color = acropolisAgxCurve(clamp(color, 0.0, 1.0));
  color = pow(max(color, vec3(0.0)), vec3(gradeLook.z));
  float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
  color = luma + gradeLook.w * (color - luma);
  color = pow(max(outset * color, vec3(0.0)), vec3(2.2));
  return clamp(fromRec2020 * color, 0.0, 1.0);
}`;export function gradeUniforms(){return{gradeBalance:new THREE.Uniform(new THREE.Vector3(1,1,1)),gradeLook:new THREE.Uniform(new THREE.Vector4(TUNE.gradeContrast,TUNE.gradePivot,TUNE.gradePower,TUNE.gradeSaturation))}}export function updateGrade(uniforms,balance=null){uniforms.gradeLook.value.set(TUNE.gradeContrast,TUNE.gradePivot,TUNE.gradePower,TUNE.gradeSaturation);if(balance)uniforms.gradeBalance.value.fromArray(balance)}export class GradeEffect extends Effect{constructor(){const uniforms={...gradeUniforms(),gradeVignette:new THREE.Uniform(new THREE.Vector2(TUNE.vignetteOffset,TUNE.vignette))};super("AcropolisGrade",`${GRADE_GLSL}
      uniform vec2 gradeVignette;
      void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
        // Lens falloff acts on light, so it is applied before the display curve.
        float d = distance(uv, vec2(0.5)) * (gradeVignette.x + gradeVignette.y);
        float falloff = 1.0 - smoothstep(gradeVignette.x * 0.799, 0.8, d);
        outputColor = vec4(acropolisGrade(inputColor.rgb * falloff), inputColor.a);
      }`,{blendFunction:BlendFunction.SRC,uniforms:new Map(Object.entries(uniforms))});this.gradeUniforms=uniforms}setBalance(r,g,b){this.gradeUniforms.gradeBalance.value.set(r,g,b)}update(){updateGrade(this.gradeUniforms);this.gradeUniforms.gradeVignette.value.set(TUNE.vignetteOffset,TUNE.vignette)}}
