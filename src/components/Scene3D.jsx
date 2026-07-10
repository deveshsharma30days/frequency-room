import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  ContactShadows,
  Environment,
  MeshTransmissionMaterial,
  Sparkles,
} from '@react-three/drei'
import { useRef, useMemo, Suspense, createContext, useContext } from 'react'
import * as THREE from 'three'

const HoverContext = createContext(null)
const HOVER_SPEED = 18 // fast snap (~0.12s) but frame-smooth

const BAR_COUNT = 48
const RADIUS = 1.9
const MODEL_SCALE = 0.84

function damp(current, target, delta, speed = HOVER_SPEED) {
  return THREE.MathUtils.lerp(current, target, 1 - Math.exp(-speed * delta))
}

function useHover() {
  const ctx = useContext(HoverContext)
  if (!ctx) return { current: { intensity: 0, target: 0 } }
  return ctx
}

function HoverDriver() {
  const hover = useHover()
  useFrame((_, delta) => {
    const goal = hover.current.target ? 1 : 0
    hover.current.intensity = damp(hover.current.intensity, goal, delta, 22)
  })
  return null
}

function FrequencySpectrum({ spectrumRef }) {
  const hover = useHover()
  const meshRefs = useRef([])
  const materials = useRef([])
  const barState = useRef([])

  const bars = useMemo(
    () =>
      Array.from({ length: BAR_COUNT }, (_, i) => ({
        x: Math.cos((i / BAR_COUNT) * Math.PI * 2) * RADIUS,
        z: Math.sin((i / BAR_COUNT) * Math.PI * 2) * RADIUS,
        accent: i % 7 === 0,
        widthScale: i % 7 === 0 ? 1.45 : 1.25,
      })),
    []
  )

  if (barState.current.length !== BAR_COUNT) {
    barState.current = bars.map(() => ({ sx: 1, sy: 1, sz: 1 }))
  }

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const h = hover.current.intensity
    const boost = 1 + h * 0.7
    const heightMul = 2.1 + h * 0.45

    meshRefs.current.forEach((mesh, i) => {
      if (!mesh) return
      const barHeight =
        0.18 +
        Math.abs(Math.sin(t * 2.3 * boost + i * 0.3)) * (0.52 + h * 0.3) +
        Math.abs(Math.sin(t * 4.2 + i * 0.11)) * 0.22
      const targetY = barHeight * heightMul
      const targetXZ = 1 + (bars[i].widthScale - 1) * h

      const s = barState.current[i]
      s.sy = damp(s.sy, targetY, delta, 14)
      s.sx = damp(s.sx, targetXZ, delta, 20)
      s.sz = damp(s.sz, targetXZ, delta, 20)

      mesh.scale.set(s.sx, s.sy, s.sz)
      mesh.position.y = s.sy / 2
    })

    materials.current.forEach((mat) => {
      if (!mat) return
      mat.emissiveIntensity = damp(mat.emissiveIntensity, 0.7 + h * 1.5, delta, 18)
      mat.envMapIntensity = damp(mat.envMapIntensity, 1.4 + h * 1.0, delta, 18)
    })
  })

  return (
    <group ref={spectrumRef}>
      {bars.map((bar, i) => (
        <mesh
          key={i}
          ref={(el) => { meshRefs.current[i] = el }}
          position={[bar.x, 0, bar.z]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[bar.accent ? 0.11 : 0.065, 1, bar.accent ? 0.11 : 0.065]} />
          <meshPhysicalMaterial
            ref={(el) => { materials.current[i] = el }}
            color={bar.accent ? '#F0ABFC' : '#C084FC'}
            emissive={bar.accent ? '#E879F9' : '#A855F7'}
            emissiveIntensity={0.7}
            metalness={0.85}
            roughness={0.18}
            clearcoat={1}
            clearcoatRoughness={0.1}
            envMapIntensity={1.4}
          />
        </mesh>
      ))}
    </group>
  )
}

function GlassWaveRing() {
  const hover = useHover()
  const ref = useRef()
  const spin = useRef(0)
  const scale = useRef(1)

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const h = hover.current.intensity
    if (!ref.current) return

    spin.current += delta * (0.15 + h * 0.35)
    scale.current = damp(scale.current, 1 + h * 0.18, delta, 20)

    ref.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.4) * 0.06
    ref.current.rotation.z = spin.current
    ref.current.scale.setScalar(scale.current)
  })

  return (
    <mesh ref={ref} castShadow>
      <torusGeometry args={[1.72, 0.045, 32, 128]} />
      <MeshTransmissionMaterial
        backside
        samples={6}
        resolution={512}
        thickness={0.7}
        chromaticAberration={0.08}
        anisotropy={0.3}
        distortion={0.1}
        distortionScale={0.2}
        temporalDistortion={0.04}
        iridescence={1}
        iridescenceIOR={1.3}
        iridescenceThicknessRange={[0, 1000]}
        color="#C084FC"
        attenuationColor="#7C3AED"
        attenuationDistance={2}
      />
    </mesh>
  )
}

function MetallicRings() {
  const hover = useHover()
  const ref = useRef()
  const mats = useRef([])
  const spin = useRef(0)
  const ringScale = useRef(1)

  useFrame((state, delta) => {
    const h = hover.current.intensity
    if (!ref.current) return

    spin.current += delta * (0.06 + h * 0.08)
    ringScale.current = damp(ringScale.current, 1 + h * 0.1, delta, 20)

    ref.current.rotation.z = spin.current
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * (0.12 + h * 0.08)
    ref.current.scale.setScalar(ringScale.current)

    mats.current.forEach((mat) => {
      if (mat) mat.emissiveIntensity = damp(mat.emissiveIntensity, 0.3 + h * 0.8, delta, 18)
    })
  })

  return (
    <group ref={ref}>
      {[2.05, 2.45, 2.85].map((r, i) => (
        <mesh key={r} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[r, 0.014, 16, 120]} />
          <meshPhysicalMaterial
            ref={(el) => { mats.current[i] = el }}
            color={i === 1 ? '#E879F9' : '#A855F7'}
            emissive={i === 1 ? '#D946EF' : '#7C3AED'}
            emissiveIntensity={0.3}
            metalness={1}
            roughness={0.12}
            clearcoat={1}
            transparent
            opacity={0.55 - i * 0.1}
            envMapIntensity={1.8}
          />
        </mesh>
      ))}
    </group>
  )
}

function Core() {
  const hover = useHover()
  const core = useRef()
  const glow = useRef()
  const coreScale = useRef(0.26)
  const glowScale = useRef(2.2)
  const glowOpacity = useRef(0.06)

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const h = hover.current.intensity
    const pulse = Math.sin(t * 2.8) * 0.03

    coreScale.current = damp(coreScale.current, 0.26 + h * 0.08 + pulse, delta, 16)
    glowScale.current = damp(glowScale.current, 2.2 + h * 0.6, delta, 16)
    glowOpacity.current = damp(glowOpacity.current, 0.06 + h * 0.08, delta, 18)

    if (core.current) core.current.scale.setScalar(coreScale.current)
    if (glow.current) {
      glow.current.scale.setScalar(coreScale.current * glowScale.current)
      glow.current.material.opacity = glowOpacity.current
    }
  })

  return (
    <group>
      <mesh ref={glow}>
        <sphereGeometry args={[1, 48, 48]} />
        <meshBasicMaterial color="#A855F7" transparent opacity={0.06} depthWrite={false} />
      </mesh>
      <mesh ref={core} castShadow>
        <sphereGeometry args={[1, 64, 64]} />
        <meshPhysicalMaterial
          color="#FAF5FF"
          emissive="#E879F9"
          emissiveIntensity={1.2}
          metalness={0.4}
          roughness={0.08}
          clearcoat={1}
          clearcoatRoughness={0.05}
          envMapIntensity={2}
        />
      </mesh>
    </group>
  )
}

function ShadowedParticles() {
  const hover = useHover()
  const ref = useRef()
  const count = 200
  const particleScale = useRef(1)

  const { positions, scales, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const sc = new Float32Array(count)
    const spd = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 2.4 + Math.random() * 2.0
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = (Math.random() - 0.5) * 3.2
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)
      sc[i] = 0.008 + Math.random() * 0.022
      spd[i] = 0.2 + Math.random() * 0.6
    }
    return { positions: pos, scales: sc, speeds: spd }
  }, [])

  const dummy = useMemo(() => new THREE.Object3D(), [])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const h = hover.current.intensity
    if (!ref.current) return

    particleScale.current = damp(particleScale.current, 1 + h * 0.5, delta, 18)

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const speed = speeds[i] * (1 + h * 1.8)
      const orbit = t * speed * 0.12
      const bx = positions[i3]
      const by = positions[i3 + 1] + Math.sin(t * speed + i) * 0.1
      const bz = positions[i3 + 2]
      dummy.position.set(
        bx * Math.cos(orbit) - bz * Math.sin(orbit),
        by,
        bx * Math.sin(orbit) + bz * Math.cos(orbit)
      )
      dummy.scale.setScalar(scales[i] * particleScale.current)
      dummy.updateMatrix()
      ref.current.setMatrixAt(i, dummy.matrix)
    }
    ref.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshPhysicalMaterial
        color="#4C1D95"
        emissive="#7C3AED"
        emissiveIntensity={0.15}
        metalness={0.9}
        roughness={0.35}
        transparent
        opacity={0.5}
        envMapIntensity={0.8}
      />
    </instancedMesh>
  )
}

function DustMotes() {
  return (
    <>
      <Sparkles count={50} scale={5.5} size={1.4} speed={0.25} opacity={0.28} color="#C084FC" />
      <Sparkles count={30} scale={4} size={2} speed={0.12} opacity={0.16} color="#E879F9" />
    </>
  )
}

function FrequencyAssembly({ pointerRef }) {
  const spectrumRef = useRef()
  const group = useRef()
  const hover = useHover()
  const tilt = useRef({ x: 0, z: 0 })
  const scale = useRef({ x: MODEL_SCALE, y: MODEL_SCALE, z: MODEL_SCALE })
  const spin = useRef(0)
  const floatY = useRef(0)

  useFrame((state, delta) => {
    const h = hover.current.intensity
    const t = state.clock.elapsedTime
    const px = pointerRef?.current?.x ?? state.pointer.x
    const py = pointerRef?.current?.y ?? state.pointer.y

    const targetTiltX = py * (0.18 + h * 0.55)
    const targetTiltZ = px * (0.14 + h * 0.45)
    tilt.current.x = damp(tilt.current.x, targetTiltX, delta, 12 + h * 8)
    tilt.current.z = damp(tilt.current.z, targetTiltZ, delta, 12 + h * 8)

    const hoverScale = MODEL_SCALE * (1 + h * 0.1)
    scale.current.x = damp(scale.current.x, hoverScale, delta, 20)
    scale.current.y = damp(scale.current.y, hoverScale * (1 + h * 0.03), delta, 20)
    scale.current.z = damp(scale.current.z, hoverScale, delta, 20)

    spin.current += delta * (0.12 + h * 0.5)
    floatY.current = Math.sin(t * 0.9) * (0.06 * (1 - h * 0.7))

    if (group.current) {
      group.current.rotation.y = spin.current
      group.current.rotation.x = tilt.current.x
      group.current.rotation.z = tilt.current.z
      group.current.scale.set(scale.current.x, scale.current.y, scale.current.z)
      group.current.position.y = floatY.current
    }
  })

  return (
    <group ref={group}>
      <ShadowedParticles />
      <DustMotes />
      <MetallicRings />
      <GlassWaveRing />
      <FrequencySpectrum spectrumRef={spectrumRef} />
      <Core />
    </group>
  )
}

function SceneLights() {
  const hover = useHover()
  const key = useRef()
  const fill = useRef()
  const keyInt = useRef(2.5)
  const fillInt = useRef(1.2)

  useFrame((_, delta) => {
    const h = hover.current.intensity
    keyInt.current = damp(keyInt.current, 2.5 + h * 2.0, delta, 18)
    fillInt.current = damp(fillInt.current, 1.2 + h * 1.2, delta, 18)
    if (key.current) key.current.intensity = keyInt.current
    if (fill.current) fill.current.intensity = fillInt.current
  })

  return (
    <>
      <ambientLight intensity={0.25} color="#1e1035" />
      <directionalLight
        ref={key}
        position={[5, 8, 5]}
        intensity={2.5}
        color="#F5F3FF"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-far={30}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-bias={-0.0001}
      />
      <pointLight ref={fill} position={[-4, 2, 4]} intensity={1.2} color="#E879F9" distance={20} decay={2} />
      <pointLight position={[0, -3, 2]} intensity={0.6} color="#7C3AED" distance={15} decay={2} />
      <spotLight position={[0, 6, 0]} intensity={1.5} angle={0.5} penumbra={1} color="#C084FC" castShadow />
    </>
  )
}

function SceneContent({ hoverRef, pointerRef }) {
  return (
    <HoverContext.Provider value={hoverRef}>
      <PointerBridge pointerRef={pointerRef} />
      <HoverDriver />
      <CameraRig pointerRef={pointerRef} />
      <SceneLights />
      <Environment preset="night" environmentIntensity={0.45} />

      <FrequencyAssembly pointerRef={pointerRef} />

      <ContactShadows
        position={[0, -2.4, 0]}
        opacity={0.45}
        scale={10}
        blur={2.4}
        far={4.5}
        color="#000000"
        resolution={512}
      />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]} receiveShadow>
        <circleGeometry args={[2.8, 64]} />
        <shadowMaterial transparent opacity={0.2} />
      </mesh>
    </HoverContext.Provider>
  )
}

function PointerBridge({ pointerRef }) {
  useFrame((state) => {
    if (pointerRef?.current) {
      state.pointer.x = pointerRef.current.x
      state.pointer.y = pointerRef.current.y
    }
  })
  return null
}

function CameraRig({ pointerRef }) {
  const hover = useHover()
  const { camera, pointer } = useThree()
  const look = useRef({ x: 0, y: 0.4 })
  const camZ = useRef(8.4)
  const camY = useRef(0.45)

  useFrame((_, delta) => {
    const h = hover.current.intensity
    const px = pointerRef?.current?.x ?? pointer.x
    const py = pointerRef?.current?.y ?? pointer.y
    const targetX = px * (0.2 + h * 0.5)
    const targetY = 0.4 + py * (0.12 + h * 0.28)

    look.current.x = damp(look.current.x, targetX, delta, 10 + h * 6)
    look.current.y = damp(look.current.y, targetY, delta, 10 + h * 6)
    camZ.current = damp(camZ.current, 8.4 + h * 0.35, delta, 18)
    camY.current = damp(camY.current, 0.45 + h * 0.1, delta, 18)

    camera.position.z = camZ.current
    camera.position.y = camY.current
    camera.lookAt(look.current.x, look.current.y, 0)
  })

  return null
}

export default function Scene3D() {
  const hoverRef = useRef({ intensity: 0, target: 0 })
  const pointerRef = useRef({ x: 0, y: 0 })

  const syncPointer = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
    pointerRef.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1
  }

  return (
    <div className="absolute inset-y-0 left-0 right-0 z-[5] flex items-center justify-center overflow-visible lg:left-1/2 lg:w-1/2">
      <div
        className="pointer-events-none absolute h-[min(85vw,520px)] w-[min(85vw,520px)] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(124,58,237,0.22) 0%, rgba(88,28,135,0.06) 50%, transparent 72%)',
        }}
      />

      <div className="relative mx-auto h-[min(70vh,600px)] w-full max-w-[min(92vw,680px)] lg:h-[min(85vh,760px)] lg:max-w-[min(48vw,720px)]">
        {/* Full-area hover capture — works on every pixel of the container */}
        <div
          className="absolute inset-0 z-20 cursor-pointer"
          onPointerEnter={(e) => { hoverRef.current.target = 1; syncPointer(e) }}
          onPointerLeave={() => { hoverRef.current.target = 0 }}
          onPointerMove={syncPointer}
          aria-hidden
        />
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.45, 8.4], fov: 39 }}
          style={{ background: 'transparent', width: '100%', height: '100%', pointerEvents: 'none' }}
          shadows
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: 'high-performance',
          }}
          onCreated={({ gl, scene }) => {
            gl.setClearColor(0x000000, 0)
            scene.background = null
            gl.shadowMap.enabled = true
            gl.shadowMap.type = THREE.PCFSoftShadowMap
            gl.toneMapping = THREE.ACESFilmicToneMapping
            gl.toneMappingExposure = 1.05
          }}
        >
          <Suspense fallback={null}>
            <SceneContent hoverRef={hoverRef} pointerRef={pointerRef} />
          </Suspense>
        </Canvas>
      </div>
    </div>
  )
}
