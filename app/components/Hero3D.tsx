"use client"

import { Canvas } from "@react-three/fiber"
import {
  OrbitControls,
  MeshDistortMaterial,
  Sphere,
  Float,
  Text3D,
  Center,
  Stars,
  TorusKnot
} from "@react-three/drei"
import { Suspense, useRef, useMemo } from "react"
import * as THREE from "three"

// Floating Shapes Component
function FloatingShapes() {
  const groupRef = useRef<THREE.Group>(null)

  // Pre-generate positions/colors for particles for performance
  const particles = useMemo(() => {
    return [...Array(20)].map(() => ({
      position: [
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 5,
        (Math.random() - 0.5) * 8
      ] as [number, number, number], // tuple for TS
      color: `hsl(${Math.random() * 360}, 70%, 60%)`,
      emissive: `hsl(${Math.random() * 360}, 70%, 20%)`,
      size: 0.05 + Math.random() * 0.1,
      speed: 1 + Math.random() * 2,
      floatIntensity: 1 + Math.random() * 2
    }))
  }, [])

  return (
    <group ref={groupRef}>
      {/* Main Floating Sphere - Blue Glass */}
      <Float speed={2} rotationIntensity={1.5} floatIntensity={2} floatingRange={[0.5, 1.5]}>
        <Sphere args={[1.8, 100, 200]} position={[0, 0, 0]}>
          <MeshDistortMaterial
            color="#3b82f6"
            emissive="#1e3a8a"
            distort={0.6}
            speed={3}
            roughness={0.1}
            metalness={0.3}
            transparent
            opacity={0.9}
          />
        </Sphere>
      </Float>

      {/* Small Floating Sphere - Purple */}
      <Float speed={1.5} rotationIntensity={1} floatIntensity={1.5} floatingRange={[-1, 1]}>
        <Sphere args={[0.8, 64, 64]} position={[3, 1, -2]}>
          <MeshDistortMaterial
            color="#8b5cf6"
            emissive="#4c1d95"
            distort={0.4}
            speed={2}
            roughness={0.2}
            metalness={0.4}
            transparent
            opacity={0.8}
          />
        </Sphere>
      </Float>

      {/* Rotating Torus Knot - Pink Glass */}
      <Float speed={2.5} rotationIntensity={2} floatIntensity={1} floatingRange={[-0.5, 0.5]}>
        <TorusKnot args={[1.2, 0.3, 128, 16]} position={[-2.5, -1, 1]}>
          <MeshDistortMaterial
            color="#ec4899"
            emissive="#831843"
            distort={0.3}
            speed={1.5}
            roughness={0.1}
            metalness={0.2}
            transparent
            opacity={0.7}
            wireframe
          />
        </TorusKnot>
      </Float>

      {/* Icosahedron - Cyan */}
      <Float speed={3} rotationIntensity={2.5} floatIntensity={2} floatingRange={[-1, 2]}>
        <mesh position={[2, -1.5, -3]} scale={1.2}>
          <icosahedronGeometry args={[1, 1]} />
          <MeshDistortMaterial
            color="#06b6d4"
            emissive="#155e75"
            distort={0.5}
            speed={2.5}
            roughness={0.1}
            metalness={0.3}
            transparent
            opacity={0.8}
            wireframe
          />
        </mesh>
      </Float>

      {/* Floating Rings - White Glass */}
      <Float speed={1.8} rotationIntensity={1} floatIntensity={1.5}>
        <mesh position={[1, 2, -4]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.5, 0.1, 16, 100]} />
          <MeshDistortMaterial
            color="#ffffff"
            distort={0.2}
            speed={1}
            roughness={0.1}
            metalness={0.1}
            transparent
            opacity={0.3}
          />
        </mesh>
      </Float>

      {/* Floating Particles */}
      {particles.map((p, i) => (
        <Float key={i} speed={p.speed} rotationIntensity={0.5} floatIntensity={p.floatIntensity}>
          <mesh position={p.position}>
            <sphereGeometry args={[p.size, 8, 8]} />
            <meshStandardMaterial
              color={p.color}
              emissive={p.emissive}
              transparent
              opacity={0.6}
            />
          </mesh>
        </Float>
      ))}

      {/* 3D Text - Floating Name */}
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <Center position={[0, -2, 2]}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.5}
            height={0.1}
            curveSegments={12}
            bevelEnabled
            bevelThickness={0.02}
            bevelSize={0.02}
            bevelOffset={0}
            bevelSegments={5}
          >
            MUHAMMAD BUX
            <meshStandardMaterial
              color="#ffffff"
              emissive="#3b82f6"
              roughness={0.1}
              metalness={0.8}
              transparent
              opacity={0.9}
            />
          </Text3D>
        </Center>
      </Float>

      {/* Floating Particles Ring */}
      <Float speed={3} rotationIntensity={2} floatIntensity={1}>
        <group position={[0, 1, -3]}>
          {[...Array(8)].map((_, i) => {
            const angle = (i / 8) * Math.PI * 2
            const radius = 2
            return (
              <mesh key={i} position={[Math.cos(angle) * radius, Math.sin(angle) * radius, 0] as [number, number, number]}>
                <sphereGeometry args={[0.1, 8, 8]} />
                <meshStandardMaterial color="#60a5fa" emissive="#2563eb" transparent opacity={0.8} />
              </mesh>
            )
          })}
        </group>
      </Float>
    </group>
  )
}

// Main Hero3D Component
export default function Hero3D() {
  return (
    <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black via-blue-950/20 to-black">
      <Canvas camera={{ position: [5, 2, 8], fov: 45, near: 0.1, far: 1000 }}>
        {/* Lights */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <directionalLight position={[-5, 3, -5]} intensity={0.5} color="#8b5cf6" />
        <pointLight position={[2, 3, 4]} intensity={0.8} color="#3b82f6" />
        <pointLight position={[-3, -1, 2]} intensity={0.5} color="#ec4899" />
        <hemisphereLight args={['#ffffff', '#111111', 0.3]} />

        {/* Stars */}
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

        {/* 3D Floating Shapes */}
        <Suspense fallback={null}>
          <FloatingShapes />
        </Suspense>

        {/* Orbit Controls */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableRotate={true}
          autoRotate
          autoRotateSpeed={0.8}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 3}
          dampingFactor={0.05}
          rotateSpeed={0.5}
        />

        {/* Fog */}
        <fog attach="fog" args={['#000000', 10, 30]} />
      </Canvas>

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30 pointer-events-none" />
    </div>
  )
}