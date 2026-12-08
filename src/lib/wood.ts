import { useThree } from "@react-three/fiber"
import { useEffect, useLayoutEffect, useRef, useState } from "react"
import * as THREE from "three"
import { type FinishId, type SpeciesId, type StyleId, speciesById } from "../data/catalog"

const INCH = 0.0254

const WOOD_TEXTURE: Record<SpeciesId, string> = {
  "white-oak": "white_oak_veneer",
  walnut: "walnut_veneer",
  "red-oak": "red_oak_veneer",
  ash: "ash_veneer",
  maple: "white_maple_veneer",
  hickory: "oak_veneer_01",
  mahogany: "rosewood_veneer1",
  teak: "teak_veneer",
  tigerwood: "teak_veneer",
  "american-cherry": "cherry_veneer",
  "brazilian-cherry": "sapele_veneer",
  quartersawn: "white_oak_veneer",
  birch: "white_maple_veneer",
  sapele: "sapele_veneer_02",
  cumaru: "teak_veneer",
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
  white_oak_veneer: [144, 121, 98],
  red_oak_veneer: [195, 171, 145],
  walnut_veneer: [138, 106, 81],
  ash_veneer: [172, 149, 125],
  white_maple_veneer: [227, 212, 185],
  oak_veneer_01: [161, 126, 87],
  rosewood_veneer1: [109, 50, 16],
  teak_veneer: [176, 130, 87],
  cherry_veneer: [224, 176, 132],
  sapele_veneer: [198, 129, 89],
  sapele_veneer_02: [178, 116, 88],
}

const FACE_COLOR: Record<SpeciesId, string> = {
  "white-oak": "#c4a06c",
  walnut: "#8d6348",
  "red-oak": "#c47a58",
  ash: "#e6d4b6",
  maple: "#ead9be",
  hickory: "#c9a06e",
  mahogany: "#8f4a30",
  teak: "#c4a06c",
  tigerwood: "#b8733a",
  "american-cherry": "#a85c3c",
  "brazilian-cherry": "#8a3828",
  quartersawn: "#dcc9a6",
  birch: "#f2e6d4",
  sapele: "#a45a38",
  cumaru: "#8d6434",
}

const GRAIN_ALONG_U = new Set([
  "red_oak_veneer",
  "ash_veneer",
  "white_maple_veneer",
  "teak_veneer",
  "cherry_veneer",
  "sapele_veneer_02",
])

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

const createEndGrain = (faceHex: string, seed: number) => {
  const size = 1024
  const face = hexToRgb(faceHex)
  const early: [number, number, number] = [face[0], face[1], face[2]]
  const late: [number, number, number] = [
    Math.round(face[0] * 0.74),
    Math.round(face[1] * 0.7),
    Math.round(face[2] * 0.66),
  ]
  const rings = 7 + (seed % 3)
  const color = new Uint8ClampedArray(size * size * 4)
  const height = new Float32Array(size * size)

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const across = x / (size - 1)
      const up = y / (size - 1)
      const bow = Math.sin(across * Math.PI) * 0.06
      const drift = Math.sin(across * 11 + seed) * 0.015 + Math.sin(up * 7 + seed * 0.2) * 0.01
      const wave = Math.sin((up + bow + drift) * rings * Math.PI * 2)
      const line = Math.pow(Math.max(0, wave), 8)
      const index = y * size + x
      height[index] = 0.5 - line * 0.06
      const pixel = index * 4
      color[pixel] = blendByte(early[0], late[0], line)
      color[pixel + 1] = blendByte(early[1], late[1], line)
      color[pixel + 2] = blendByte(early[2], late[2], line)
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
  float cathedral = sin(p.x * 4.2) * 0.016 + sin(p.x * 10.5 + 0.7) * 0.005;
  return woodOrient(vec2(p.z * 0.58 + cathedral + 0.36, p.x * 0.26 + 0.52));
}

vec2 woodEdgeUv(vec3 p) {
  return woodOrient(vec2(p.y * 22.0 + 0.18, p.x * 0.26 + 0.52));
}

vec2 woodEndUv(vec3 p) {
  float across = p.z / max(uWidth, 0.05) + 0.5;
  float up = p.y / max(uThick, 0.01);
  return vec2(across, up);
}

// Butcher block keeps the solid face. Strips are only on the two ends.
float woodIsButcher() {
  return step(0.5, uStyle) * step(uStyle, 1.5);
}

vec2 woodButcherCell(vec3 p) {
  float across = clamp(p.z / max(uWidth, 0.05) + 0.5, 0.0, 0.999);
  float strips = clamp(floor(uWidth / 0.09144 + 0.5), 3.0, 4.0);
  return vec2(floor(across * strips), fract(across * strips));
}

vec2 woodButcherUv(vec3 p) {
  vec2 cell = woodButcherCell(p);
  float up = p.y / max(uThick, 0.01);
  return woodOrient(vec2(cell.y * 0.22 + cell.x * 0.31 + 0.04, up * 0.9 + cell.x * 0.23 + 0.16));
}

float woodEndMask(vec3 n) {
  return smoothstep(0.58, 0.9, abs(n.x));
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

vec4 woodButcherEnd(vec3 p) {
  vec2 cell = woodButcherCell(p);
  vec4 color = woodSample(map, woodButcherUv(p), -0.55);
  color.rgb = woodGrade(woodLinear(color.rgb));
  float tone = 0.88 + 0.18 * fract(sin(cell.x * 12.9898) * 43758.5453);
  color.rgb *= tone;
  float seam = min(cell.y, 1.0 - cell.y);
  float line = 1.0 - smoothstep(0.01, 0.05, seam);
  color.rgb *= 1.0 - line * 0.52;
  color.a = 1.0;
  return color;
}

vec4 woodAlbedo(vec3 p, vec3 n) {
  vec4 topColor = woodSample(map, woodFaceUv(p), -0.9);
  vec4 edgeColor = woodSample(map, woodEdgeUv(p), -1.35);
  vec4 endColor = texture2D(uEndMap, woodEndUv(p));
  topColor.rgb = woodGrade(woodLinear(topColor.rgb));
  edgeColor.rgb = woodGrade(woodLinear(edgeColor.rgb)) * vec3(0.94);
  endColor.rgb = woodLinear(endColor.rgb);
  endColor = mix(endColor, woodButcherEnd(p), woodIsButcher());
  vec4 sideColor = mix(topColor, edgeColor, woodEdgeMask(n));
  vec4 color = mix(sideColor, endColor, woodEndMask(n));
  if (uStripe > 0.5) {
    float band = 0.62 + 0.38 * smoothstep(-0.2, 0.85, sin(p.z * 78.0 + sin(p.x * 6.0)));
    color.rgb *= band;
  }
  return color;
}

vec3 woodPerturb(vec3 p, vec3 n) {
  vec3 topN = woodSample(normalMap, woodFaceUv(p), -0.2).xyz * 2.0 - 1.0;
  vec3 edgeN = woodSample(normalMap, woodEdgeUv(p), -0.8).xyz * 2.0 - 1.0;
  vec3 endN = texture2D(uEndNormal, woodEndUv(p)).xyz * 2.0 - 1.0;
  vec3 stripN = woodSample(normalMap, woodButcherUv(p), -0.35).xyz * 2.0 - 1.0;
  endN = mix(endN, stripN, woodIsButcher());
  vec3 tangentN = mix(topN, edgeN, woodEdgeMask(n));
  tangentN = mix(tangentN, endN, woodEndMask(n));
  float scale = mix(uNormalScale, uNormalScale * 0.42, woodEdgeMask(n));
  scale = mix(scale, mix(0.16, 0.5, woodIsButcher()), woodEndMask(n));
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
    shader.vertexShader = `varying vec3 vObjPos;\nvarying vec3 vObjNormal;\nvarying vec3 vGrainView;\nvarying vec3 vGrainUp;\n${shader.vertexShader}`
    shader.vertexShader = shader.vertexShader.replace(
      "#include <project_vertex>",
      "vObjPos = transformed;\nvObjNormal = objectNormal;\nvGrainView = normalize(mat3(modelViewMatrix) * vec3(1.0, 0.0, 0.0));\nvGrainUp = normalize(mat3(modelViewMatrix) * vec3(0.0, 1.0, 0.0));\n#include <project_vertex>",
    )
    shader.fragmentShader = `varying vec3 vObjPos;\nvarying vec3 vObjNormal;\nvarying vec3 vGrainView;\nvarying vec3 vGrainUp;\nuniform mat3 normalMatrix;\nuniform sampler2D uEndMap;\nuniform sampler2D uEndNormal;\nuniform float uWidth;\nuniform float uThick;\nuniform float uStyle;\nuniform float uStripe;\nuniform float uNormalScale;\nuniform float uGloss;\nuniform vec3 uTint;\nuniform float uFlip;\n${shader.fragmentShader}`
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
    vec3 objN = normalize(vObjNormal);
    float butcherEnd = woodIsButcher() * woodEndMask(objN);
    vec3 grainAxis = mix(vGrainView, vGrainUp, butcherEnd);
    vec3 grainT = grainAxis - normal * dot(normal, grainAxis);
    float grainLen = length(grainT);
    if (grainLen > 0.05) {
      grainT /= grainLen;
      float along = (1.0 - woodEndMask(objN) * (1.0 - butcherEnd)) * mix(1.0, 0.15, woodEdgeMask(objN));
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
  material.customProgramCacheKey = () => "stairs4u-wood-v17"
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
    uStripe: { value: speciesId === "tigerwood" ? 1 : 0 },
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
  uniforms.uStripe.value = speciesId === "tigerwood" ? 1 : 0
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
