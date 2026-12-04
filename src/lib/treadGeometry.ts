import * as THREE from "three"

const INCH = 0.0254
const NOSE = 0.125 * INCH

export const createTreadGeometry = (lengthIn: number, widthIn: number, thickIn: number) => {
  const width = widthIn * INCH
  const thick = thickIn * INCH
  const length = lengthIn * INCH
  const radius = Math.min(NOSE, thick * 0.45, width * 0.2)
  const body = width - radius

  const shape = new THREE.Shape()
  shape.moveTo(0, 0)
  shape.lineTo(0, thick)
  shape.lineTo(body, thick)
  shape.absarc(body, thick - radius, radius, Math.PI / 2, 0, true)
  shape.lineTo(width, 0)
  shape.lineTo(0, 0)

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: length,
    bevelEnabled: false,
    curveSegments: 16,
    steps: 1,
  })
  geometry.translate(-width / 2, 0, -length / 2)
  geometry.rotateY(Math.PI / 2)

  const position = geometry.attributes.position
  const normal = geometry.attributes.normal
  const uv = new Float32Array(position.count * 2)
  for (let index = 0; index < position.count; index += 1) {
    const x = position.getX(index)
    const y = position.getY(index)
    const z = position.getZ(index)
    const endCap = Math.abs(normal.getX(index)) > 0.85
    uv[index * 2] = endCap ? z / width + 0.5 : x / length + 0.5
    uv[index * 2 + 1] = endCap ? y / thick : z / width + 0.5
  }
  geometry.setAttribute("uv", new THREE.BufferAttribute(uv, 2))
  geometry.computeVertexNormals()
  return geometry
}
