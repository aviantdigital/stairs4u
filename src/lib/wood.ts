import { useThree } from "@react-three/fiber"
import { useEffect, useLayoutEffect, useRef, useState } from "react"
import * as THREE from "three"
import { type FinishId, type SpeciesId, type StyleId, speciesById } from "../data/catalog"

const INCH = 0.0254

const WOOD_TEXTURE: Record<SpeciesId, string> = {
  "white-oak": "photo_white_oak",
  walnut: "photo_walnut",
  "red-oak": "photo_red_oak",
  ash: "photo_ash",
  maple: "photo_maple",
  hickory: "photo_hickory",
  mahogany: "photo_mahogany",
  teak: "photo_teak",
  tigerwood: "photo_tigerwood",
  "american-cherry": "photo_american_cherry",
  "brazilian-cherry": "photo_brazilian_cherry",
  quartersawn: "photo_quartersawn",
  birch: "photo_birch",
  sapele: "photo_sapele",
  cumaru: "photo_cumaru",
}

const FINISH_SURFACE: Record<
  FinishId,
  {
    roughness: number
    clearcoat: number
    clearcoatRoughness: number
    sheen: number
    sheenRoughness: number
    anisotropy: number
    gloss: number
    normalScale: number
    specularIntensity: number
  }
> = {
  unfinished: {
    roughness: 0.94,
    clearcoat: 0,
    clearcoatRoughness: 1,
    sheen: 0,
    sheenRoughness: 1,
    anisotropy: 0.08,
    gloss: 0,
    normalScale: 0.72,
    specularIntensity: 0.28,
  },
  stained: {
    roughness: 0.86,
    clearcoat: 0,
    clearcoatRoughness: 1,
    sheen: 0,
    sheenRoughness: 1,
    anisotropy: 0.12,
    gloss: 0,
    normalScale: 0.55,
    specularIntensity: 0.36,
  },
}

type WoodUniforms = {
  uEndMap: { value: THREE.Texture }
  uEndNormal: { value: THREE.Texture }
  uWidth: { value: number }
  uThick: { value: number }
  uStyle: { value: number }
  uStripe: { value: number }
  uNormalScale: { value: number }
  uGloss: { value: number }
  uTint: { value: THREE.Vector3 }
  uFlip: { value: number }
}

const hexToRgb = (hex: string) => {
  const value = hex.replace("#", "")
  return [
    Number.parseInt(value.slice(0, 2), 16),
    Number.parseInt(value.slice(2, 4), 16),
    Number.parseInt(value.slice(4, 6), 16),
  ]
}

const styleValue = (style: StyleId) => (style === "butcher-block" ? 1 : style === "cascade" ? 2 : 0)

const PHOTO_RGB: Record<string, [number, number, number]> = {
  photo_white_oak: [222, 168, 113],
  photo_walnut: [125, 94, 81],
  photo_red_oak: [217, 163, 122],
  photo_ash: [233, 213, 185],
  photo_maple: [241, 232, 207],
  photo_hickory: [188, 156, 121],
  photo_mahogany: [144, 71, 41],
  photo_teak: [191, 132, 68],
  photo_tigerwood: [185, 123, 62],
  photo_american_cherry: [184, 115, 78],
  photo_brazilian_cherry: [170, 97, 47],
  photo_quartersawn: [212, 167, 101],
  photo_birch: [244, 234, 216],
  photo_sapele: [155, 90, 56],
  photo_cumaru: [178, 123, 65],
}

const FACE_COLOR: Record<SpeciesId, string> = {
  "white-oak": "#dea871",
  walnut: "#7d5e51",
  "red-oak": "#d9a37a",
  ash: "#e9d5b9",
  maple: "#f1e8cf",
  hickory: "#bc9c79",
  mahogany: "#904729",
  teak: "#bf8444",
  tigerwood: "#b97b3e",
  "american-cherry": "#b8734e",
  "brazilian-cherry": "#aa612f",
  quartersawn: "#d4a765",
  birch: "#f4ead8",
  sapele: "#9b5a38",
  cumaru: "#b27b41",
}

const GRAIN_ALONG_U = new Set<string>()

const linearByte = (value: number) => Math.pow(value / 255, 2.2)

const tintFor = (speciesId: SpeciesId) => {
  const photo = PHOTO_RGB[WOOD_TEXTURE[speciesId]]
  const face = hexToRgb(FACE_COLOR[speciesId])
  const tint = new THREE.Vector3(
    linearByte(face[0]) / linearByte(photo[0]),
    linearByte(face[1]) / linearByte(photo[1]),
    linearByte(face[2]) / linearByte(photo[2]),
  )
  tint.clampScalar(0.28, 2.7)
  return tint
}

export const woodDiffuseUrl = (speciesId: SpeciesId) => `/textures/wood/${WOOD_TEXTURE[speciesId]}_diff.jpg`

/** Pre-baked 260px grain swatch, graded like the 3D tread (scripts/bake-wood-swatches.mjs). */
export const woodSwatchUrl = (speciesId: SpeciesId) => `/photos/grain/${speciesId}.webp`

export const woodFaceColor = (speciesId: SpeciesId) => FACE_COLOR[speciesId]

export const woodGradeScale = (speciesId: SpeciesId): [number, number, number] => {
  const tint = tintFor(speciesId)
  return [tint.x, tint.y, tint.z]
}

const studioByte = (linear: number, mean: number) => {
  const desat = Math.min(0.35, mean)
  const mixed = linear * (1 - desat) + mean * desat
  const lit = mixed * 1.75 + 0.01
  const shaped = lit / (1 + Math.max(0, lit - 0.55) * 0.6)
  return Math.round(Math.pow(Math.min(Math.max(shaped, 0), 1), 1 / 2.2) * 255)
}

const smoothStep = (edge0: number, edge1: number, value: number) => {
  const amount = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)))
  return amount * amount * (3 - 2 * amount)
}

export const tigerStripe = (across: number, along: number) => {
  const span = 11.5 * INCH
  const width = (across - 0.5) * span
  const length = (along - 0.5) * span
  const wave = Math.sin(width * 78 + Math.sin(length * 6))
  return 0.62 + 0.38 * smoothStep(-0.2, 0.85, wave)
}

export const gradeWoodPixel = (
  red: number,
  green: number,
  blue: number,
  scale: [number, number, number],
  band = 1,
) => {
  const linR = Math.pow(red / 255, 2.2) * scale[0] * band
  const linG = Math.pow(green / 255, 2.2) * scale[1] * band
  const linB = Math.pow(blue / 255, 2.2) * scale[2] * band
  const mean = (linR + linG + linB) / 3
  return [studioByte(linR, mean), studioByte(linG, mean), studioByte(linB, mean)]
}

export const woodPreviewColor = (speciesId: SpeciesId) => {
  const [red, green, blue] = hexToRgb(FACE_COLOR[speciesId])
  const [outR, outG, outB] = gradeWoodPixel(red, green, blue, [1, 1, 1])
  return `rgb(${outR} ${outG} ${outB})`
}

const prepareMap = (texture: THREE.Texture, colorSpace: THREE.ColorSpace, anisotropy: number) => {
  const same =
    texture.userData.prepared === true &&
    texture.colorSpace === colorSpace &&
    texture.anisotropy === anisotropy &&
    texture.wrapS === THREE.RepeatWrapping
  texture.colorSpace = colorSpace
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.magFilter = THREE.LinearFilter
  texture.minFilter = THREE.LinearMipmapLinearFilter
  texture.generateMipmaps = true
  texture.anisotropy = anisotropy
  if (same) return
  texture.needsUpdate = true
  texture.userData.prepared = true
}

const blendByte = (from: number, to: number, amount: number) => Math.round(from + (to - from) * amount)

const END_COLUMNS = 6
const END_ROWS = 2

const endBlock = (across: number, up: number) => {
  const column = Math.min(END_COLUMNS - 1, Math.floor(across * END_COLUMNS))
  const row = Math.min(END_ROWS - 1, Math.floor(up * END_ROWS))
  const localX = across * END_COLUMNS - column
  const localY = up * END_ROWS - row
  const seam = 0.028
  const glued = (column > 0 && localX < seam) || (row > 0 && localY < seam)
  return { localX, localY, toneIndex: row * END_COLUMNS + column, glued }
}

const unitRange = (value: number) => {
  const wrapped = value - Math.floor(value)
  return wrapped < 0 ? wrapped + 1 : wrapped
}

const createEndGrain = (faceHex: string, seed: number) => {
  const size = 1024
  const face = hexToRgb(faceHex)
  const pore: [number, number, number] = [
    Math.round(face[0] * 0.55),
    Math.round(face[1] * 0.48),
    Math.round(face[2] * 0.38),
  ]
  const glue: [number, number, number] = [
    Math.round(face[0] * 0.93),
    Math.round(face[1] * 0.9),
    Math.round(face[2] * 0.84),
  ]
  const hash = (a: number, b: number) => {
    const n = Math.sin(a * 127.1 + b * 311.7 + seed * 19.2) * 43758.5453
    return n - Math.floor(n)
  }
  const color = new Uint8ClampedArray(size * size * 4)
  const height = new Float32Array(size * size)

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const across = x / (size - 1)
      const up = y / (size - 1)
      const block = endBlock(across, up)
      const id = block.toneIndex + 1
      const tone = 0.9 + hash(id, 1) * 0.12
      const warmth = (hash(id, 2) - 0.5) * 16
      const count = 14 + Math.floor(hash(id, 3) * 8)
      const wave = Math.sin(block.localY * (2.4 + hash(id, 4) * 1.6) + hash(id, 5) * 6.2) * 0.018
      const stripe = unitRange((block.localX + wave) * count)
      const edge = Math.min(stripe, 1 - stripe)
      const fiber = 0.72 + 0.28 * Math.sin(block.localY * 22 + block.localX * 5 + hash(id, 6) * 8)
      const line = edge < 0.04 ? (1 - edge / 0.04) ** 1.2 * (0.62 + hash(id, 7) * 0.22) * fiber : 0
      const soft = 0.5 + 0.5 * Math.sin((block.localX + wave) * Math.PI * (2 + (id % 3)))
      const shade = 0.93 + soft * 0.07
      const index = y * size + x
      height[index] = block.glued ? 0.492 : 0.5 - line * 0.035
      const pixel = index * 4
      if (block.glued) {
        color[pixel] = glue[0]
        color[pixel + 1] = glue[1]
        color[pixel + 2] = glue[2]
      } else {
        const red = Math.min(255, Math.max(0, face[0] + warmth))
        const green = Math.min(255, Math.max(0, face[1] + warmth * 0.45))
        const blue = Math.min(255, Math.max(0, face[2] - warmth * 0.15))
        color[pixel] = Math.round(blendByte(red, pore[0], line) * tone * shade)
        color[pixel + 1] = Math.round(blendByte(green, pore[1], line) * tone * shade)
        color[pixel + 2] = Math.round(blendByte(blue, pore[2], line) * tone * shade)
      }
      color[pixel + 3] = 255
    }
  }

  const normal = new Uint8ClampedArray(size * size * 4)
  const strength = 0.35
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const sample = (sx: number, sy: number) => height[Math.min(size - 1, Math.max(0, sy)) * size + Math.min(size - 1, Math.max(0, sx))]
      const dx = (sample(x - 1, y) - sample(x + 1, y)) * strength
      const dy = (sample(x, y - 1) - sample(x, y + 1)) * strength
      const length = Math.hypot(dx, dy, 1)
      const index = (y * size + x) * 4
      normal[index] = (dx / length) * 127 + 128
      normal[index + 1] = (dy / length) * 127 + 128
      normal[index + 2] = (1 / length) * 127 + 128
      normal[index + 3] = 255
    }
  }

  const colorTexture = new THREE.DataTexture(color, size, size)
  colorTexture.colorSpace = THREE.NoColorSpace
  colorTexture.wrapS = THREE.ClampToEdgeWrapping
  colorTexture.wrapT = THREE.ClampToEdgeWrapping
  colorTexture.needsUpdate = true

  const normalTexture = new THREE.DataTexture(normal, size, size)
  normalTexture.colorSpace = THREE.NoColorSpace
  normalTexture.wrapS = THREE.ClampToEdgeWrapping
  normalTexture.wrapT = THREE.ClampToEdgeWrapping
  normalTexture.needsUpdate = true

  return { colorTexture, normalTexture }
}

const WOOD_SHADER = /* glsl */ `
vec4 woodSample(sampler2D tex, vec2 uv, float bias) {
  return texture2D(tex, uv, bias);
}

vec2 woodOrient(vec2 acrossAlong) {
  return uFlip > 0.5 ? acrossAlong.yx : acrossAlong;
}

vec2 woodFaceUv(vec3 p) {
  if (uStyle > 1.5) {
    return woodOrient(vec2(p.z * 0.7 + sin(p.x * 6.0) * 0.02 + 0.33, p.x * 0.28 + p.z * 0.18 + 0.55));
  }
  if (uStyle > 0.5) {
    float across = p.z / max(uWidth, 0.05) + 0.5;
    float strip = floor(across * 10.0);
    float local = fract(across * 10.0);
    return woodOrient(vec2(local * 0.16 + strip * 0.083, p.x * 0.28 + strip * 0.17 + 0.2));
  }
  float across = clamp(p.z / max(uWidth, 0.05) + 0.5, 0.0, 1.0);
  float along = clamp(p.x * 0.85 + 0.5, 0.03, 0.97);
  return vec2(across * 0.9 + 0.05, along);
}

vec2 woodEdgeUv(vec3 p) {
  return woodOrient(vec2(p.y * 22.0 + 0.18, p.x * 0.26 + 0.52));
}

vec2 woodEndUv(vec3 p) {
  float across = clamp(p.z / max(uWidth, 0.05) + 0.5, 0.0, 1.0);
  float up = clamp(p.y / max(uThick, 0.01), 0.0, 1.0);
  if (uStyle > 0.5 && uStyle < 1.5) {
    float local = fract(across * 10.0);
    return vec2(local * 0.30 + 0.015, clamp(up, 0.02, 0.98));
  }
  return vec2(across, up);
}

float woodEndMask(vec3 n) {
  float along = abs(n.x);
  float longFace = max(abs(n.y), abs(n.z));
  return smoothstep(0.88, 0.98, along) * (1.0 - smoothstep(0.22, 0.5, longFace));
}

vec2 woodBoardUv(vec3 p, vec3 n) {
  // The tread sits on y = 0, so the drop runs from the top of the board to the
  // bottom. The whole long face, including the upper half, uses that same grain.
  float acrossTop = clamp((uWidth * 0.5 - p.z) / max(uWidth, 0.05), 0.0, 1.0);
  float drop = clamp((uThick - p.y) / max(uThick, 0.01), 0.0, 1.0);
  float atFront = smoothstep(0.86, 0.98, acrossTop);
  float atBack = 1.0 - smoothstep(0.0, 0.1, acrossTop);
  float topU = mix(0.04, 0.72, acrossTop);
  float frontU = mix(0.72, 0.96, drop);
  float backU = mix(0.04, 0.28, drop);
  float across = mix(mix(topU, frontU, atFront), backU, atBack);
  float along = clamp(p.x * 0.9 + 0.5, 0.02, 0.98);
  return vec2(across, along);
}

vec3 woodSharpGrain(sampler2D tex, vec2 uv) {
  vec3 fine = woodSample(tex, uv, -1.0).rgb;
  vec3 shade = (
    woodSample(tex, uv + vec2(0.28, 0.14), 3.5).rgb +
    woodSample(tex, uv + vec2(-0.28, 0.14), 3.5).rgb +
    woodSample(tex, uv + vec2(0.28, -0.14), 3.5).rgb +
    woodSample(tex, uv + vec2(-0.28, -0.14), 3.5).rgb
  ) * 0.25;
  vec3 tone = woodSample(tex, vec2(0.42, 0.5), 6.0).rgb;
  return max(tone + (fine - shade), vec3(0.0));
}

float woodEdgeMask(vec3 n) {
  float side = abs(n.z);
  float top = abs(n.y);
  return smoothstep(0.62, 0.92, side / (side + top + 0.0001));
}

vec3 woodLinear(vec3 color) {
  return pow(max(color, vec3(0.0)), vec3(2.2));
}

vec3 woodGrade(vec3 color) {
  return max(color, vec3(0.0)) * uTint;
}

vec4 woodAlbedo(vec3 p, vec3 n) {
  vec2 faceUv = uStyle < 0.5 ? woodBoardUv(p, n) : woodFaceUv(p);
  vec4 topColor = woodSample(map, faceUv, -0.25);
  if (uStyle < 0.5) topColor.rgb = woodSharpGrain(map, faceUv);
  vec4 edgeColor = woodSample(map, uStyle < 0.5 ? faceUv : woodEdgeUv(p), -0.45);
  if (uStyle < 0.5) edgeColor.rgb = topColor.rgb;
  vec4 endColor = texture2D(uEndMap, woodEndUv(p));
  // The photo already includes studio light. Pull the albedo down so the
  // stage lights land on that same color instead of washing it out.
  float woodGain = 0.58;
  topColor.rgb = woodGrade(woodLinear(topColor.rgb)) * woodGain;
  edgeColor.rgb = woodGrade(woodLinear(edgeColor.rgb)) * vec3(0.94) * woodGain;
  endColor.rgb = woodGrade(woodLinear(endColor.rgb)) * woodGain;
  float edgeMix = uStyle < 0.5 ? 0.0 : woodEdgeMask(n);
  vec4 sideColor = mix(topColor, edgeColor, edgeMix);
  vec4 color = mix(sideColor, endColor, woodEndMask(n));
  if (uStyle > 0.5 && uStyle < 1.5) {
    float seam = fract(p.z / max(uWidth, 0.05) * 10.0 + 0.5);
    float line = smoothstep(0.045, 0.0, seam) + smoothstep(0.955, 1.0, seam);
    color.rgb *= 1.0 - line * 0.42;
  }
  if (uStripe > 0.5) {
    float band = 0.62 + 0.38 * smoothstep(-0.2, 0.85, sin(p.z * 78.0 + sin(p.x * 6.0)));
    color.rgb *= band;
  }
  return color;
}

vec3 woodPerturb(vec3 p, vec3 n) {
  vec2 faceUv = uStyle < 0.5 ? woodBoardUv(p, n) : woodFaceUv(p);
  vec3 topN = woodSample(normalMap, faceUv, 0.0).xyz * 2.0 - 1.0;
  vec3 edgeN = woodSample(normalMap, uStyle < 0.5 ? faceUv : woodEdgeUv(p), 0.0).xyz * 2.0 - 1.0;
  vec3 endN = texture2D(uEndNormal, woodEndUv(p)).xyz * 2.0 - 1.0;
  float edgeMix = uStyle < 0.5 ? 0.0 : woodEdgeMask(n);
  vec3 tangentN = mix(topN, edgeN, edgeMix);
  tangentN = mix(tangentN, endN, woodEndMask(n));
  float scale = mix(uStyle < 0.5 ? 0.34 : uNormalScale, uNormalScale * 0.42, edgeMix);
  scale = mix(scale, 0.16, woodEndMask(n));
  tangentN.xy *= scale;
  vec3 helper = abs(n.y) > 0.86 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
  vec3 tangent = normalize(cross(helper, n));
  vec3 bitangent = cross(n, tangent);
  return normalize(tangent * tangentN.x + bitangent * tangentN.y + n * tangentN.z);
}

float woodRough(vec3 p, vec3 n) {
  float topR = woodSample(roughnessMap, woodFaceUv(p), -0.15).g;
  float edgeMask = woodEdgeMask(n);
  float face = mix(0.9, clamp(topR, 0.62, 1.0), 0.16);
  float sideR = mix(face, 0.98, edgeMask);
  float rough = mix(sideR, 0.94, woodEndMask(n));
  return clamp(rough, 0.78, 1.0);
}
`

const bindWoodShader = (material: THREE.MeshPhysicalMaterial, uniforms: WoodUniforms) => {
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms)
    shader.vertexShader = `varying vec3 vObjPos;\nvarying vec3 vObjNormal;\nvarying vec3 vGrainView;\n${shader.vertexShader}`
    shader.vertexShader = shader.vertexShader.replace(
      "#include <project_vertex>",
      "vObjPos = transformed;\nvObjNormal = objectNormal;\nvGrainView = normalize(mat3(modelViewMatrix) * vec3(1.0, 0.0, 0.0));\n#include <project_vertex>",
    )
    shader.fragmentShader = `varying vec3 vObjPos;\nvarying vec3 vObjNormal;\nvarying vec3 vGrainView;\nuniform mat3 normalMatrix;\nuniform sampler2D uEndMap;\nuniform sampler2D uEndNormal;\nuniform float uWidth;\nuniform float uThick;\nuniform float uStyle;\nuniform float uStripe;\nuniform float uNormalScale;\nuniform float uGloss;\nuniform vec3 uTint;\nuniform float uFlip;\n${shader.fragmentShader}`
    shader.fragmentShader = shader.fragmentShader.replace("void main() {", `${WOOD_SHADER}\nvoid main() {`)
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <map_fragment>",
      "vec4 sampledDiffuseColor = woodAlbedo(vObjPos, normalize(vObjNormal));\ndiffuseColor *= sampledDiffuseColor;",
    )
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <normal_fragment_maps>",
      "normal = normalize(normalMatrix * woodPerturb(vObjPos, normalize(vObjNormal)));",
    )
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <roughnessmap_fragment>",
      "float roughnessFactor = clamp(roughness * woodRough(vObjPos, normalize(vObjNormal)), 0.55, 1.0);",
    )
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <lights_physical_fragment>",
      `#include <lights_physical_fragment>
#ifdef USE_ANISOTROPY
  {
    vec3 grainT = vGrainView - normal * dot(normal, vGrainView);
    float grainLen = length(grainT);
    if (grainLen > 0.05) {
      grainT /= grainLen;
      vec3 objN = normalize(vObjNormal);
      float along = (1.0 - woodEndMask(objN)) * mix(1.0, 0.15, woodEdgeMask(objN));
      material.anisotropy = saturate(material.anisotropy * along);
      material.alphaT = mix(pow2(material.roughness), 1.0, pow2(material.anisotropy));
      material.anisotropyT = grainT;
      material.anisotropyB = normalize(cross(normal, grainT));
    }
  }
#endif`,
    )
    material.userData.shader = shader
  }
  material.customProgramCacheKey = () => "stairs4u-wood-v24"
}

type WoodMaps = {
  id: string
  map: THREE.Texture
  normalMap: THREE.Texture
  roughnessMap: THREE.Texture
}

type WoodBits = {
  map: ImageBitmap
  normalMap: ImageBitmap
  roughnessMap: ImageBitmap
  used: number
}

const woodBits = new Map<string, WoodBits>()
const woodTextures = new Map<string, WoodMaps>()
const woodPending = new Map<string, Promise<WoodMaps>>()
const woodPins: string[] = []
let visibleWoodId = ""
let woodStamp = 0
let woodsWarming = false

const deviceMemory =
  typeof navigator === "undefined" ? 8 : ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8)
const WOOD_KEEP = deviceMemory <= 4 ? 2 : deviceMemory < 16 ? 6 : Number.POSITIVE_INFINITY

const bitmapLoader = new THREE.ImageBitmapLoader()
bitmapLoader.setOptions({ imageOrientation: "flipY", premultiplyAlpha: "none" })

const woodFileUrls = (id: string) =>
  [
    `/textures/wood/${id}_diff_4k.jpg`,
    `/textures/wood/${id}_nor_4k.jpg`,
    `/textures/wood/${id}_rough_4k.jpg`,
  ] as const

const uniqueWoodIds = () => [...new Set(Object.values(WOOD_TEXTURE))]

const pinWood = (id: string) => {
  const next = [id, ...woodPins.filter((item) => item !== id)].slice(0, 2)
  woodPins.splice(0, woodPins.length, ...next)
}

const trimWoods = () => {
  const ranked = [...woodBits.entries()].sort((left, right) => right[1].used - left[1].used)
  const keep = new Set<string>(woodPins)
  if (visibleWoodId) keep.add(visibleWoodId)
  ranked.slice(0, WOOD_KEEP).forEach(([id]) => keep.add(id))
  for (const [id, bits] of woodBits) {
    if (keep.has(id)) continue
    bits.map.close()
    bits.normalMap.close()
    bits.roughnessMap.close()
    woodBits.delete(id)
    const maps = woodTextures.get(id)
    if (!maps) continue
    maps.map.dispose()
    maps.normalMap.dispose()
    maps.roughnessMap.dispose()
    woodTextures.delete(id)
  }
}

const mapsFromBits = (id: string, bits: WoodBits): WoodMaps => {
  const map = new THREE.Texture(bits.map)
  const normalMap = new THREE.Texture(bits.normalMap)
  const roughnessMap = new THREE.Texture(bits.roughnessMap)
  map.flipY = false
  normalMap.flipY = false
  roughnessMap.flipY = false
  return { id, map, normalMap, roughnessMap }
}

const loadWoodMaps = (id: string) => {
  const existing = woodTextures.get(id)
  if (existing) {
    const bits = woodBits.get(id)
    if (bits) bits.used = ++woodStamp
    return Promise.resolve(existing)
  }
  const inflight = woodPending.get(id)
  if (inflight) return inflight
  const promise = Promise.all(woodFileUrls(id).map((url) => bitmapLoader.loadAsync(url)))
    .then(([map, normalMap, roughnessMap]) => {
      const bits = { map, normalMap, roughnessMap, used: ++woodStamp }
      woodBits.set(id, bits)
      const maps = mapsFromBits(id, bits)
      woodTextures.set(id, maps)
      trimWoods()
      return woodTextures.get(id) ?? maps
    })
    .finally(() => {
      woodPending.delete(id)
    })
  woodPending.set(id, promise)
  return promise
}

export const preloadWood = (speciesId: SpeciesId) => {
  const id = WOOD_TEXTURE[speciesId]
  pinWood(id)
  void loadWoodMaps(id).catch(() => undefined)
}

export const preloadAllWoods = () => {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
  if (connection?.saveData || connection?.effectiveType === "2g" || connection?.effectiveType === "slow-2g") return
  if (woodsWarming) return
  woodsWarming = true
  const warm = async () => {
    for (const id of uniqueWoodIds()) {
      if (woodTextures.has(id) || woodPending.has(id)) continue
      try {
        await loadWoodMaps(id)
      } catch {
        continue
      }
    }
  }
  void warm()
}

const createWoodMaterial = (
  maps: WoodMaps,
  speciesId: SpeciesId,
  finish: FinishId,
  width: number,
  thickness: number,
  style: StyleId,
  anisotropy: number,
) => {
  prepareMap(maps.map, THREE.NoColorSpace, anisotropy)
  prepareMap(maps.normalMap, THREE.NoColorSpace, anisotropy)
  prepareMap(maps.roughnessMap, THREE.NoColorSpace, anisotropy)
  const species = speciesById(speciesId)
  const surface = FINISH_SURFACE[finish]
  const end = createEndGrain(FACE_COLOR[speciesId], species.seed)
  const material = new THREE.MeshPhysicalMaterial({
    map: maps.map,
    normalMap: maps.normalMap,
    roughnessMap: maps.roughnessMap,
    roughness: surface.roughness,
    metalness: 0,
    clearcoat: surface.clearcoat,
    clearcoatRoughness: surface.clearcoatRoughness,
    sheen: surface.sheen,
    sheenRoughness: surface.sheenRoughness,
    sheenColor: new THREE.Color(species.base),
    anisotropy: surface.anisotropy,
    specularIntensity: surface.specularIntensity,
    envMapIntensity: 0.32,
    normalScale: new THREE.Vector2(1, 1),
  })
  const uniforms: WoodUniforms = {
    uEndMap: { value: end.colorTexture },
    uEndNormal: { value: end.normalTexture },
    uWidth: { value: width * INCH },
    uThick: { value: Math.max(0.012, thickness * INCH) },
    uStyle: { value: styleValue(style) },
    uStripe: { value: 0 },
    uNormalScale: { value: surface.normalScale },
    uGloss: { value: surface.gloss },
    uTint: { value: tintFor(speciesId) },
    uFlip: { value: GRAIN_ALONG_U.has(maps.id) ? 1 : 0 },
  }
  material.userData.uniforms = uniforms
  material.userData.end = end
  material.userData.speciesId = speciesId
  material.userData.mapId = maps.id
  bindWoodShader(material, uniforms)
  return material
}

const applyWoodMaterial = (
  material: THREE.MeshPhysicalMaterial,
  maps: WoodMaps,
  speciesId: SpeciesId,
  finish: FinishId,
  width: number,
  thickness: number,
  style: StyleId,
  gl: THREE.WebGLRenderer,
) => {
  const anisotropy = gl.capabilities.getMaxAnisotropy()
  prepareMap(maps.map, THREE.NoColorSpace, anisotropy)
  prepareMap(maps.normalMap, THREE.NoColorSpace, anisotropy)
  prepareMap(maps.roughnessMap, THREE.NoColorSpace, anisotropy)
  gl.initTexture(maps.map)
  gl.initTexture(maps.normalMap)
  gl.initTexture(maps.roughnessMap)
  if (material.userData.mapId !== maps.id) {
    material.map = maps.map
    material.normalMap = maps.normalMap
    material.roughnessMap = maps.roughnessMap
    material.userData.mapId = maps.id
    material.needsUpdate = true
  }
  const uniforms = material.userData.uniforms as WoodUniforms
  const surface = FINISH_SURFACE[finish]
  if (material.userData.speciesId !== speciesId) {
    const species = speciesById(speciesId)
    const end = createEndGrain(FACE_COLOR[speciesId], species.seed)
    const previous = material.userData.end as { colorTexture: THREE.Texture; normalTexture: THREE.Texture } | undefined
    previous?.colorTexture.dispose()
    previous?.normalTexture.dispose()
    uniforms.uEndMap.value = end.colorTexture
    uniforms.uEndNormal.value = end.normalTexture
    material.userData.end = end
    material.userData.speciesId = speciesId
    material.sheenColor.set(species.base)
  }
  uniforms.uWidth.value = width * INCH
  uniforms.uThick.value = Math.max(0.012, thickness * INCH)
  uniforms.uStyle.value = styleValue(style)
  uniforms.uStripe.value = 0
  uniforms.uNormalScale.value = surface.normalScale
  uniforms.uGloss.value = surface.gloss
  uniforms.uTint.value.copy(tintFor(speciesId))
  uniforms.uFlip.value = GRAIN_ALONG_U.has(maps.id) ? 1 : 0
  material.roughness = surface.roughness
  material.clearcoat = surface.clearcoat
  material.clearcoatRoughness = surface.clearcoatRoughness
  material.sheen = surface.sheen
  material.sheenRoughness = surface.sheenRoughness
  material.anisotropy = surface.anisotropy
  material.specularIntensity = surface.specularIntensity
  material.envMapIntensity = 0.32
  visibleWoodId = maps.id
  pinWood(maps.id)
}

export const useWoodMaterial = (
  speciesId: SpeciesId,
  finish: FinishId,
  width: number,
  thickness: number,
  style: StyleId,
) => {
  const gl = useThree((state) => state.gl)
  const textureId = WOOD_TEXTURE[speciesId]
  const shown = useRef<WoodMaps | null>(null)
  const materialRef = useRef<THREE.MeshPhysicalMaterial | null>(null)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    pinWood(textureId)
    let alive = true
    const ready = woodTextures.get(textureId)
    if (ready) {
      shown.current = ready
      return () => {
        alive = false
      }
    }
    loadWoodMaps(textureId)
      .then((maps) => {
        if (!alive) return
        shown.current = maps
        setTick((value) => value + 1)
      })
      .catch(() => undefined)
    return () => {
      alive = false
    }
  }, [textureId])

  useEffect(() => {
    return () => {
      const material = materialRef.current
      if (!material) return
      const end = material.userData.end as { colorTexture: THREE.Texture; normalTexture: THREE.Texture } | undefined
      end?.colorTexture.dispose()
      end?.normalTexture.dispose()
      material.userData.disposed = true
      material.dispose()
      materialRef.current = null
    }
  }, [])

  const cached = woodTextures.get(textureId)
  if (cached) shown.current = cached
  const display = cached ?? shown.current
  const anisotropy = gl.capabilities.getMaxAnisotropy()
  if (display && (!materialRef.current || materialRef.current.userData.disposed)) {
    materialRef.current = createWoodMaterial(display, speciesId, finish, width, thickness, style, anisotropy)
  }

  useLayoutEffect(() => {
    const material = materialRef.current
    const maps = woodTextures.get(textureId) ?? shown.current
    if (!material || material.userData.disposed || !maps) return
    applyWoodMaterial(material, maps, speciesId, finish, width, thickness, style, gl)
  }, [anisotropy, finish, gl, speciesId, style, textureId, thickness, tick, width])

  if (!display || !materialRef.current || materialRef.current.userData.disposed) {
    throw loadWoodMaps(textureId)
  }

  return materialRef.current
}
