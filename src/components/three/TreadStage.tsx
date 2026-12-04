import { ContactShadows, OrbitControls, useGLTF } from "@react-three/drei"
import { TouchOrbit } from "./TouchOrbit"
import { Canvas, useThree } from "@react-three/fiber"
import { ArrowCounterClockwise } from "@phosphor-icons/react"
import { Component, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react"
import { useReducedMotion } from "motion/react"
import * as THREE from "three"
import type { OrbitControls as OrbitControlsImpl } from "three/addons/controls/OrbitControls.js"
import type { TreadConfig } from "../../data/catalog"
import { cn } from "../../lib/cn"
import { focusRing } from "../ui/Buttons"
import { createTreadGeometry } from "../../lib/treadGeometry"
import { useWoodMaterial } from "../../lib/wood"
import { ModelLoader } from "./ModelLoader"
import { StudioRig } from "./StudioRig"

const MODEL_URL = "/models/tread.glb"

useGLTF.preload(MODEL_URL)

type StageProps = {
  config: TreadConfig
  autoRotate?: boolean
  showChrome?: boolean
  /** fires once the tread mesh has painted, so the page can swap the photo out */
  onReady?: () => void
}

const ProceduralTread = ({ config, onReady }: { config: TreadConfig; onReady?: () => void }) => {
  const material = useWoodMaterial(config.species, config.finish, config.width, config.thickness, config.style)
  const geometry = useMemo(
    () => createTreadGeometry(config.length, config.width, config.thickness),
    [config.length, config.width, config.thickness],
  )

  useEffect(() => {
    onReady?.()
  }, [onReady])

  useEffect(() => {
    return () => geometry.dispose()
  }, [geometry])

  return <mesh geometry={geometry} material={material} />
}

const applyMorphs = (root: THREE.Object3D, config: TreadConfig) => {
  let keyed = false
  root.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) return
    const dictionary = obj.morphTargetDictionary
    const influences = obj.morphTargetInfluences
    if (!dictionary || !influences) return
    if (
      dictionary.length === undefined ||
      dictionary.width === undefined ||
      dictionary.thickness === undefined
    ) {
      return
    }
    keyed = true
    influences[dictionary.length] = (config.length - 36) / 24
    influences[dictionary.width] = (config.width - 10.5) / 2
    influences[dictionary.thickness] = (config.thickness - 1.5) / 4.5
  })
  return keyed
}

const meshHasKeys = (root: THREE.Object3D) => {
  let keyed = false
  root.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh) || !obj.morphTargetDictionary) return
    const dictionary = obj.morphTargetDictionary
    if (
      dictionary.length !== undefined &&
      dictionary.width !== undefined &&
      dictionary.thickness !== undefined
    ) {
      keyed = true
    }
  })
  return keyed
}

const GltfTread = ({ config, onReady }: { config: TreadConfig; onReady: () => void }) => {
  const gltf = useGLTF(MODEL_URL)
  const material = useWoodMaterial(config.species, config.finish, config.width, config.thickness, config.style)
  const scene = useMemo(() => {
    const clone = gltf.scene.clone(true)
    clone.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.morphTargetInfluences) {
        obj.morphTargetInfluences = obj.morphTargetInfluences.slice()
      }
    })
    return clone
  }, [gltf.scene])
  const keyed = useMemo(() => meshHasKeys(scene), [scene])

  useLayoutEffect(() => {
    if (!keyed) return
    applyMorphs(scene, config)
    scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) obj.material = material
    })
    onReady()
  }, [scene, material, config, onReady, keyed])

  if (!keyed) return <ProceduralTread config={config} onReady={onReady} />
  return <primitive object={scene} />
}

class ModelBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) return this.props.fallback
    return this.props.children
  }
}

const FRAME_PULL = 1.62
const frameSpan = (thickness: number) =>
  Math.max(0.82, 60 * 0.0254 * 1.28, thickness * 0.0254 * 9)

const framePosition = (thickness: number) => {
  const span = frameSpan(thickness)
  return [span * 0.34 * FRAME_PULL, span * 0.24 * FRAME_PULL, -span * 0.64 * FRAME_PULL] as const
}

const FitCamera = ({ thickness, active }: { thickness: number; active: boolean }) => {
  const camera = useThree((state) => state.camera)
  const controls = useThree((state) => state.controls) as OrbitControlsImpl | null

  useLayoutEffect(() => {
    if (!active) return
    const [x, y, z] = framePosition(thickness)
    camera.position.set(x, y, z)
    camera.lookAt(0, 0.025, 0)
    if (controls) {
      controls.target.set(0, 0.025, 0)
      controls.update()
    }
  }, [active, camera, controls, thickness])

  return null
}

const GrabWatcher = ({ onGrab }: { onGrab: () => void }) => {
  const controls = useThree((state) => state.controls) as OrbitControlsImpl | null

  useEffect(() => {
    if (!controls) return
    const handleStart = () => onGrab()
    controls.addEventListener("start", handleStart)
    return () => controls.removeEventListener("start", handleStart)
  }, [controls, onGrab])

  return null
}

const TreadStage = ({ config, autoRotate = false, showChrome = false, onReady }: StageProps) => {
  const reduce = useReducedMotion()
  const [ready, setReady] = useState(false)
  const [held, setHeld] = useState(false)
  const [viewKey, setViewKey] = useState(0)
  const [present, setPresent] = useState(true)
  const [leave, setLeave] = useState(false)
  const painted = useRef(false)
  const turn = useRef<THREE.Group>(null)
  const readyRef = useRef(onReady)
  useEffect(() => {
    readyRef.current = onReady
  }, [onReady])
  const markReady = useCallback(() => {
    setReady(true)
    readyRef.current?.()
  }, [])
  const handleGrab = useCallback(() => setHeld(true), [])

  useEffect(() => {
    painted.current = true
  }, [])

  useLayoutEffect(() => {
    if (!ready) return
    if (!painted.current) {
      setPresent(false)
      return
    }
    setLeave(true)
    const done = window.setTimeout(() => setPresent(false), reduce ? 0 : 420)
    return () => window.clearTimeout(done)
  }, [ready, reduce])

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const node = turn.current
    if (!node) return
    const step = Math.PI / 14
    if (event.key === "ArrowLeft") node.rotation.y -= step
    else if (event.key === "ArrowRight") node.rotation.y += step
    else if (event.key === "ArrowUp") node.rotation.x = Math.max(-0.45, node.rotation.x - step)
    else if (event.key === "ArrowDown") node.rotation.x = Math.min(0.7, node.rotation.x + step)
    else return
    event.preventDefault()
    setHeld(true)
  }

  return (
    <div className="relative h-full min-h-0">
      {present && (
        <div
          className={cn(
            "absolute inset-0 z-20 transition-opacity duration-500",
            leave ? "pointer-events-none opacity-0" : "opacity-100",
          )}
          aria-hidden={leave}
        >
          <ModelLoader />
        </div>
      )}
      <div
        className="h-full touch-none cursor-grab outline-none active:cursor-grabbing focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        tabIndex={ready ? 0 : -1}
        aria-hidden={!ready}
        aria-label="3D model of the tread. Drag to turn it, or use the arrow keys."
        onKeyDown={handleKeyDown}
      >
        <Canvas
          key={viewKey}
          dpr={[1, window.innerWidth < 768 ? 1.5 : 2]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          camera={{ position: framePosition(2), fov: 28, near: 0.01, far: 20 }}
          style={{ touchAction: "none" }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0)
            gl.domElement.style.touchAction = "none"
          }}
        >
          <StudioRig />
          <Suspense fallback={null}>
            <ModelBoundary fallback={<ProceduralTread config={config} onReady={markReady} />}>
              <group ref={turn}>
                <GltfTread config={config} onReady={markReady} />
              </group>
            </ModelBoundary>
          </Suspense>
          <ContactShadows
            position={[0, -0.001, 0]}
            opacity={0.42}
            scale={2.4}
            blur={2.2}
            far={0.8}
            resolution={512}
            color="#14161a"
          />
          <OrbitControls
            makeDefault
            enablePan={false}
            enableDamping
            dampingFactor={0.08}
            autoRotate={Boolean(autoRotate) && !reduce && !held}
            autoRotateSpeed={0.7}
            minDistance={0.22}
            maxDistance={3.2}
            minPolarAngle={0.35}
            maxPolarAngle={Math.PI / 2 - 0.04}
            target={[0, 0.02, 0]}
          />
          <FitCamera thickness={config.thickness} active={!held} />
          <GrabWatcher onGrab={handleGrab} />
          <TouchOrbit />
        </Canvas>
      </div>
      {showChrome && ready && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3">
          <p className="max-w-[9.5rem] text-xs leading-snug text-muted sm:max-w-none">
            <span className="sm:hidden">Drag to turn. Pinch to zoom.</span>
            <span className="hidden sm:inline">Drag to turn. Arrow keys work when this view is focused.</span>
          </p>
          <button
            type="button"
            onClick={() => {
              setHeld(false)
              setViewKey((value) => value + 1)
            }}
            className={cn(
              "pointer-events-auto inline-flex min-h-11 items-center gap-2 border border-line bg-elev px-3 text-sm text-ink",
              focusRing,
            )}
          >
            <ArrowCounterClockwise size={16} weight="light" aria-hidden="true" />
            Reset view
          </button>
        </div>
      )}
    </div>
  )
}

export default TreadStage
