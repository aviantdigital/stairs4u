import { Environment } from "@react-three/drei"
import { useThree } from "@react-three/fiber"
import { Suspense, useLayoutEffect } from "react"
import * as THREE from "three"
import { RectAreaLightUniformsLib } from "three/addons/lights/RectAreaLightUniformsLib.js"

RectAreaLightUniformsLib.init()

export const StudioRig = () => {
  const gl = useThree((state) => state.gl)

  useLayoutEffect(() => {
    gl.toneMapping = THREE.ACESFilmicToneMapping
    gl.toneMappingExposure = 1.08
  }, [gl])

  return (
    <>
      <Suspense fallback={null}>
        <Environment files="/hdr/studio.hdr" environmentIntensity={0.24} environmentRotation={[0.2, 0.45, 0]} />
      </Suspense>
      <hemisphereLight args={["#f6f1e8", "#242a30", 0.14]} />
      <directionalLight position={[0.45, 2.6, -0.85]} intensity={0.72} color="#fff7f0" />
      <directionalLight position={[-1.5, 1.3, 0.9]} intensity={0.24} color="#f3eee6" />
      <rectAreaLight
        position={[0.0, 0.36, -0.52]}
        lookAt={[0, 0.05, -0.02]}
        width={1.6}
        height={0.55}
        intensity={0.55}
        color="#ffffff"
      />
    </>
  )
}
