import { useFrame, useThree } from "@react-three/fiber"

export const TouchOrbit = () => {
  const gl = useThree((state) => state.gl)

  useFrame(() => {
    if (gl.domElement.style.touchAction !== "none") gl.domElement.style.touchAction = "none"
  })

  return null
}
