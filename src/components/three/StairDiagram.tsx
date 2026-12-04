import { ContactShadows, OrbitControls } from "@react-three/drei"
import { TouchOrbit } from "./TouchOrbit"
import { Canvas } from "@react-three/fiber"
import { useLayoutEffect, useMemo, useRef } from "react"
import * as THREE from "three"
import type { StairVariant } from "../../data/stairs"
import { useTheme } from "../../lib/theme"
import { StudioRig } from "./StudioRig"

type Point = [number, number, number]

type TreadBox = {
  position: Point
  size: Point
}

type Bar = {
  from: Point
  to: Point
  width: number
  height: number
}

const RISE = 0.18
const RUN = 0.27
const TREAD_W = 0.96
const COUNT = 8

const straight = (variant: Exclude<StairVariant, "landing">) => {
  const thickness = variant === "timber" ? 0.064 : 0.04
  const z = variant === "offset" ? 0.3 : 0
  const profile =
    variant === "plate"
      ? { width: 0.022, height: 0.18 }
      : variant === "timber"
        ? { width: 0.042, height: 0.042 }
        : { width: 0.064, height: 0.074 }

  const treads: TreadBox[] = Array.from({ length: COUNT }, (_, index) => ({
    position: [(index + 0.5) * RUN, (index + 1) * RISE - thickness / 2, 0],
    size: [RUN * 0.92, thickness, TREAD_W],
  }))

  const stringers: Bar[] = [
    {
      from: [0.06, 0.05, z],
      to: [COUNT * RUN - 0.02, COUNT * RISE - 0.01, z],
      width: profile.width,
      height: profile.height,
    },
  ]

  return { treads, stringers }
}

const landing = () => {
  const count = 4
  const thickness = 0.04
  const width = 0.92
  const treads: TreadBox[] = []

  for (let index = 0; index < count; index += 1) {
    treads.push({
      position: [(index + 0.5) * RUN, (index + 1) * RISE - thickness / 2, 0],
      size: [RUN * 0.92, thickness, width],
    })
  }

  const landY = (count + 1) * RISE
  const landX = count * RUN + width / 2
  treads.push({
    position: [landX, landY - thickness / 2, 0],
    size: [width, thickness, width],
  })

  for (let index = 0; index < count; index += 1) {
    treads.push({
      position: [landX, landY + (index + 1) * RISE - thickness / 2, width / 2 + (index + 0.5) * RUN],
      size: [width, thickness, RUN * 0.92],
    })
  }

  const stringers: Bar[] = [
    {
      from: [0.06, 0.05, 0],
      to: [count * RUN, count * RISE, 0],
      width: 0.06,
      height: 0.07,
    },
    {
      from: [landX, landY, 0.04],
      to: [landX, landY + count * RISE, width / 2 + count * RUN],
      width: 0.06,
      height: 0.07,
    },
  ]

  return { treads, stringers }
}

const Stringer = ({ bar, color }: { bar: Bar; color: string }) => {
  const ref = useRef<THREE.Mesh>(null)

  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    const start = new THREE.Vector3(...bar.from)
    const end = new THREE.Vector3(...bar.to)
    mesh.position.copy(start.clone().add(end).multiplyScalar(0.5))
    mesh.lookAt(end)
    mesh.scale.set(1, 1, start.distanceTo(end))
  }, [bar])

  return (
    <mesh ref={ref}>
      <boxGeometry args={[bar.width, bar.height, 1]} />
      <meshStandardMaterial color={color} metalness={0.84} roughness={0.28} />
    </mesh>
  )
}

const StairModel = ({ variant, steel }: { variant: StairVariant; steel: string }) => {
  const scene = useMemo(() => (variant === "landing" ? landing() : straight(variant)), [variant])

  return (
    <group position={[0, -0.12, 0]}>
      {scene.stringers.map((bar) => (
        <Stringer key={`${bar.from.join()}-${bar.to.join()}`} bar={bar} color={steel} />
      ))}
      {scene.treads.map((tread) => (
        <mesh key={tread.position.join()} position={tread.position}>
          <boxGeometry args={tread.size} />
          <meshStandardMaterial color="#c4a882" roughness={0.9} metalness={0} />
        </mesh>
      ))}
    </group>
  )
}

const cameraFor = (variant: StairVariant) =>
  variant === "landing"
    ? { position: [3.4, 2.3, 3.3] as Point, target: [1.45, 0.95, 0.75] as Point }
    : { position: [2.55, 1.7, 2.7] as Point, target: [1.05, 0.62, 0] as Point }

export const StairDiagram = ({ variant, label }: { variant: StairVariant; label: string }) => {
  const { theme } = useTheme()
  const steel = theme === "dark" ? "#d5d8de" : "#343942"
  const camera = cameraFor(variant)

  return (
    <div
      className="h-[min(52svh,360px)] min-h-[260px] touch-none overflow-hidden bg-elev ring-1 ring-line sm:h-[420px] lg:h-[calc(100svh-8rem)] lg:min-h-[520px]"
      role="region"
      aria-label={label}
    >
      <Canvas
        key={variant}
        dpr={[1, 1.75]}
        camera={{ position: camera.position, fov: 32, near: 0.05, far: 40 }}
        gl={{ antialias: true, alpha: true }}
        style={{ touchAction: "none" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0)
          gl.domElement.style.touchAction = "none"
        }}
      >
        <StudioRig />
        <StairModel variant={variant} steel={steel} />
        <ContactShadows position={[1.1, 0, 0]} opacity={theme === "dark" ? 0.45 : 0.25} scale={8} blur={2.4} far={2} />
        <OrbitControls
          makeDefault
          enablePan={false}
          target={camera.target}
          minDistance={1.5}
          maxDistance={7}
          maxPolarAngle={Math.PI / 2 - 0.05}
        />
        <TouchOrbit />
      </Canvas>
    </div>
  )
}
