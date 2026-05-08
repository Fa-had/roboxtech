'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import { MotionValue } from 'framer-motion'

function WatchBody({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const edgeRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (!meshRef.current || !edgeRef.current) return
    const t = state.clock.getElapsedTime()
    const scroll = scrollProgress.get()
    
    // Subtle float
    meshRef.current.position.y = Math.sin(t * 0.5) * 0.05
    edgeRef.current.position.y = Math.sin(t * 0.5) * 0.05

    // Explosion effect based on scroll
    const explosionOffset = scroll > 0.2 ? Math.min((scroll - 0.2) * 3, 1) * 0.8 : 0
    meshRef.current.position.x = explosionOffset * 0.3
    edgeRef.current.position.x = explosionOffset * 0.3
  })

  return (
    <group>
      {/* Main body */}
      <mesh ref={meshRef}>
        <boxGeometry args={[2.2, 2.8, 0.6]} />
        <meshPhysicalMaterial
          color="#1a1a2e"
          metalness={0.9}
          roughness={0.15}
          clearcoat={0.3}
          envMapIntensity={1}
        />
      </mesh>
      {/* Edge highlight */}
      <mesh ref={edgeRef} position={[0, 0, 0.32]}>
        <planeGeometry args={[2.1, 2.7]} />
        <meshBasicMaterial color="#0ea5e9" transparent opacity={0.15} side={2} />
      </mesh>
    </group>
  )
}

function WatchDisplay({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const glowRef = useRef<THREE.Mesh>(null)
  const ringRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (!meshRef.current || !glowRef.current || !ringRef.current) return
    const t = state.clock.getElapsedTime()
    const scroll = scrollProgress.get()
    
    // Pulse glow
    const pulse = Math.sin(t * 2) * 0.2 + 0.8
    const glowMaterial = glowRef.current.material as THREE.MeshBasicMaterial
    glowMaterial.opacity = pulse * 0.3
    
    // Rotate ring
    ringRef.current.rotation.z = t * 0.3

    // Explosion
    const explosionOffset = scroll > 0.2 ? Math.min((scroll - 0.2) * 3, 1) * 1.2 : 0
    meshRef.current.position.z = 0.31 + explosionOffset * 0.4
    glowRef.current.position.z = 0.31 + explosionOffset * 0.4
    ringRef.current.position.z = 0.31 + explosionOffset * 0.4
  })

  return (
    <group>
      {/* Display screen */}
      <mesh ref={meshRef} position={[0, 0, 0.31]}>
        <planeGeometry args={[1.9, 2.5]} />
        <meshBasicMaterial color="#0a0a1a" />
      </mesh>
      {/* Screen glow */}
      <mesh ref={glowRef} position={[0, 0, 0.31]}>
        <planeGeometry args={[1.9, 2.5]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.15} />
      </mesh>
      {/* UI elements on screen */}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[-0.6 + i * 0.4, 0.8, 0.32]}>
          <planeGeometry args={[0.3, 0.02]} />
          <meshBasicMaterial color="#06b6d4" transparent opacity={0.5} />
        </mesh>
      ))}
      {/* Center time indicator */}
      <mesh position={[0, 0.1, 0.32]}>
        <planeGeometry args={[0.8, 0.15]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.6} />
      </mesh>
      {/* Ring around display */}
      <mesh ref={ringRef} position={[0, 0, 0.30]}>
        <ringGeometry args={[1.05, 1.15, 64]} />
        <meshBasicMaterial color="#d946ef" transparent opacity={0.3} side={2} />
      </mesh>
    </group>
  )
}

function WatchCrown({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const groupRef = useRef<THREE.Group>(null)
  
  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.getElapsedTime()
    const scroll = scrollProgress.get()
    
    const explosionOffset = scroll > 0.2 ? Math.min((scroll - 0.2) * 3, 1) * 2 : 0
    groupRef.current.position.x = 1.2 + explosionOffset
    groupRef.current.position.y = 1.0 + explosionOffset * 0.3
  })

  return (
    <group ref={groupRef} position={[1.2, 1.0, 0]}>
      <mesh>
        <cylinderGeometry args={[0.15, 0.15, 0.3, 16]} />
        <meshPhysicalMaterial color="#888" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 0.08, 16]} />
        <meshPhysicalMaterial color="#666" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  )
}

function WatchStraps({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const topStrapRef = useRef<THREE.Mesh>(null)
  const bottomStrapRef = useRef<THREE.Mesh>(null)
  const topConnRef = useRef<THREE.Mesh>(null)
  const bottomConnRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (!topStrapRef.current || !bottomStrapRef.current) return
    const t = state.clock.getElapsedTime()
    const scroll = scrollProgress.get()
    
    const explosionOffset = scroll > 0.2 ? Math.min((scroll - 0.2) * 3, 1) : 0
    
    // Straps separate vertically
    topStrapRef.current.position.y = 2.0 + explosionOffset * 3
    topConnRef.current!.position.y = 1.5 + explosionOffset * 2.5
    bottomStrapRef.current.position.y = -2.0 - explosionOffset * 3
    bottomConnRef.current!.position.y = -1.5 - explosionOffset * 2.5
  })

  return (
    <group>
      {/* Top strap */}
      <mesh ref={topStrapRef} position={[0, 2.0, 0]}>
        <boxGeometry args={[1.6, 1.2, 0.25]} />
        <meshPhysicalMaterial color="#1a1a2e" metalness={0.3} roughness={0.8} />
      </mesh>
      {/* Strap texture lines */}
      <mesh ref={topConnRef} position={[0, 1.5, 0]}>
        <boxGeometry args={[1.4, 0.08, 0.26]} />
        <meshBasicMaterial color="#0ea5e9" transparent opacity={0.3} />
      </mesh>
      {/* Bottom strap */}
      <mesh ref={bottomStrapRef} position={[0, -2.0, 0]}>
        <boxGeometry args={[1.6, 1.2, 0.25]} />
        <meshPhysicalMaterial color="#1a1a2e" metalness={0.3} roughness={0.8} />
      </mesh>
      <mesh ref={bottomConnRef} position={[0, -1.5, 0]}>
        <boxGeometry args={[1.4, 0.08, 0.26]} />
        <meshBasicMaterial color="#0ea5e9" transparent opacity={0.3} />
      </mesh>
    </group>
  )
}

function InternalComponents({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const groupRef = useRef<THREE.Group>(null)
  const components = useMemo(() => {
    const parts = []
    const colors = ['#06b6d4', '#d946ef', '#10b981', '#f59e0b', '#8b5cf6']
    const positions = [
      { x: -0.4, y: 0.3, z: 0 },
      { x: 0.4, y: -0.3, z: 0 },
      { x: -0.3, y: -0.5, z: 0.1 },
      { x: 0.5, y: 0.4, z: -0.1 },
      { x: 0, y: 0, z: 0 },
    ]
    
    for (let i = 0; i < 5; i++) {
      parts.push({
        color: colors[i],
        pos: positions[i],
        size: [0.12 + Math.random() * 0.15, 0.08 + Math.random() * 0.1, 0.08 + Math.random() * 0.08],
      })
    }
    return parts
  }, [])

  const meshesRef = useRef<(THREE.Mesh | null)[]>([])
  
  useFrame(() => {
    const scroll = scrollProgress.get()
    const progress = Math.max(0, Math.min(1, (scroll - 0.25) * 4))
    
    meshesRef.current.forEach((mesh, i) => {
      if (!mesh) return
      const angle = (i / components.length) * Math.PI * 2
      const radius = progress * 1.5
      mesh.position.x = components[i].pos.x + Math.cos(angle + i) * radius
      mesh.position.y = components[i].pos.y + Math.sin(angle + i * 1.5) * radius
      mesh.position.z = components[i].pos.z + progress * 0.5
      mesh.rotation.x = progress * i * 0.5
      mesh.rotation.y = progress * i * 0.3
    })
  })

  return (
    <group ref={groupRef}>
      {components.map((comp, i) => (
        <mesh
          key={i}
          ref={(el) => { meshesRef.current[i] = el }}
          position={[comp.pos.x, comp.pos.y, comp.pos.z]}
        >
          <boxGeometry args={comp.size as [number, number, number]} />
          <meshPhysicalMaterial
            color={comp.color}
            metalness={0.9}
            roughness={0.1}
            emissive={comp.color}
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}
    </group>
  )
}

function Particles({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const count = 100
  const meshRef = useRef<THREE.Points>(null)
  const geometryRef = useRef<THREE.BufferGeometry>(null)

  useMemo(() => {
    if (!geometryRef.current) return
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10
      pos[i * 3 + 2] = (Math.random() - 0.5) * 5
    }
    geometryRef.current.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  }, [])

  useFrame((state) => {
    if (!meshRef.current) return
    const attr = meshRef.current.geometry.getAttribute('position')
    if (!attr) return
    const positions = attr.array as Float32Array
    const t = state.clock.getElapsedTime()
    
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 1] += Math.sin(t + i) * 0.001
      positions[i * 3] += Math.cos(t * 0.5 + i) * 0.001
    }
    attr.needsUpdate = true
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry ref={geometryRef} />
      <pointsMaterial
        size={0.03}
        color="#06b6d4"
        transparent
        opacity={0.6}
        blending={1}
      />
    </points>
  )
}

export function SmartwatchScene({
  scrollProgress,
  exploded = false,
}: {
  scrollProgress: MotionValue<number>
  exploded?: boolean
}) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6], fov: 30 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#06b6d4" />
      <pointLight position={[-5, -3, 2]} intensity={0.8} color="#d946ef" />
      <spotLight position={[0, 5, 5]} angle={0.3} penumbra={1} intensity={0.5} color="#06b6d4" />
      
      <Float speed={2} rotationIntensity={0.1} floatIntensity={0.3}>
        <group position={[0, 0, 0]}>
          <WatchBody scrollProgress={scrollProgress} />
          <WatchDisplay scrollProgress={scrollProgress} />
          <WatchCrown scrollProgress={scrollProgress} />
          <WatchStraps scrollProgress={scrollProgress} />
          {exploded && <InternalComponents scrollProgress={scrollProgress} />}
        </group>
      </Float>

      <Particles scrollProgress={scrollProgress} />
    </Canvas>
  )
}
