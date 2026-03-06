"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { Canvas } from "@react-three/fiber"
import { Text3D, Center, Float, MeshDistortMaterial, OrbitControls } from "@react-three/drei"
import * as THREE from "three"

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  // Parallax effects based on scroll
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -200])
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -300])
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [0, 15, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 0.8])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  // Mouse movement effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  // Floating particles for 3D background
  const FloatingParticles = () => {
    const particles = useRef<THREE.Points>(null)
    
    useEffect(() => {
      if (particles.current) {
        const geometry = particles.current.geometry
        const positions = geometry.attributes.position.array as Float32Array
        
        for (let i = 0; i < positions.length; i += 3) {
          positions[i] = (Math.random() - 0.5) * 20
          positions[i + 1] = (Math.random() - 0.5) * 20
          positions[i + 2] = (Math.random() - 0.5) * 20
        }
        geometry.attributes.position.needsUpdate = true
      }
    }, [])

    return (
      <points ref={particles}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[new Float32Array(500 * 3).fill(0).map(() => (Math.random() - 0.5) * 30), 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
          color="#3b82f6"
          transparent
          opacity={0.6}
          blending={THREE.AdditiveBlending}
        />
      </points>
    )
  }

  return (
    <section ref={containerRef} className="relative min-h-screen bg-black text-white overflow-hidden py-20">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0 opacity-30">
        <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <Float speed={2} rotationIntensity={1} floatIntensity={2}>
            <Center>
              <Text3D
                font="/fonts/helvetiker_regular.typeface.json"
                size={0.8}
                height={0.2}
                curveSegments={12}
                bevelEnabled
                bevelThickness={0.02}
                bevelSize={0.02}
                bevelOffset={0}
                bevelSegments={5}
              >
                MUHAMMAD BUX
                <MeshDistortMaterial
                  color="#3b82f6"
                  emissive="#1e3a8a"
                  distort={0.4}
                  speed={2}
                  roughness={0.2}
                  metalness={0.8}
                  transparent
                  opacity={0.3}
                />
              </Text3D>
            </Center>
          </Float>
          <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
            <mesh position={[4, -2, -5]} rotation={[0.5, 0.5, 0]}>
              <torusKnotGeometry args={[1, 0.3, 100, 16]} />
              <MeshDistortMaterial
                color="#8b5cf6"
                emissive="#4c1d95"
                distort={0.3}
                speed={1}
                wireframe
                transparent
                opacity={0.2}
              />
            </mesh>
          </Float>
          <FloatingParticles />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4">
        {/* Animated Heading */}
        <motion.div style={{ rotateX, perspective: 1000 }} className="relative mb-16">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
              borderRadius: ["30% 70% 70% 30%", "70% 30% 30% 70%", "30% 70% 70% 30%"]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute -top-20 -left-20 w-64 h-64 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl"
          />
          <motion.h2
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, type: "spring" }}
            style={{
              rotateX: mousePosition.y * 0.5,
              rotateY: mousePosition.x * 0.5,
              transformStyle: "preserve-3d"
            }}
            className="text-7xl md:text-8xl font-bold text-center relative"
          >
            <span className="relative inline-block">
              <span className="absolute inset-0 text-blue-500/20 blur-2xl animate-pulse">
                ABOUT ME
              </span>
              <span className="relative bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 animate-gradient">
                ABOUT ME
              </span>
            </span>
          </motion.h2>
        </motion.div>

        {/* 3D Card Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mt-20">
          {/* Left Card */}
          <motion.div
            style={{ rotateX: mousePosition.y * 0.3, rotateY: mousePosition.x * 0.3, y: y2 }}
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all" />
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 overflow-hidden">
              <h3 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                Who Am I?
              </h3>
              <p className="text-lg text-gray-300 leading-relaxed">
                I'm <span className="text-blue-400 font-bold">Muhammad Bux</span>, a professional <span className="text-purple-400">Full Stack Developer</span> with over <span className="text-pink-400">5 years</span> of experience building high-performance web and mobile applications.
              </p>
            </div>
          </motion.div>

          {/* Right Card */}
          <motion.div
            style={{ rotateX: -mousePosition.y * 0.3, rotateY: -mousePosition.x * 0.3, y: y3 }}
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all" />
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
              <h3 className="text-3xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
                Quick Stats
              </h3>
              <div className="space-y-4">
                {[
                  { label: "Projects Completed", value: "50+", color: "blue-400" },
                  { label: "Happy Clients", value: "30+", color: "purple-400" },
                  { label: "Years Experience", value: "5+", color: "pink-400" },
                  { label: "Technologies", value: "20+", color: "indigo-400" }
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    whileHover={{ scale: 1.05, x: 10 }}
                    className="relative"
                  >
                    <div className={`absolute inset-0 bg-${stat.color}/20 rounded-xl blur-md`} />
                    <div className="relative flex justify-between items-center bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/5">
                      <span className="text-gray-300">{stat.label}</span>
                      <motion.span
                        animate={{ scale: [1, 1.2, 1], color: ["#60a5fa","#a78bfa","#f472b6","#60a5fa"] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                        className={`text-2xl font-bold text-${stat.color}`}
                      >
                        {stat.value}
                      </motion.span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}