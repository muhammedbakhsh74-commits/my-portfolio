"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useState, useEffect, useMemo } from "react"
import { Canvas } from "@react-three/fiber"
import { Float, MeshDistortMaterial, Sphere, OrbitControls } from "@react-three/drei"

export default function Skills() {

  const containerRef = useRef<HTMLDivElement | null>(null)

  const [mounted, setMounted] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    setMounted(true)
  }, [])

  const { scrollYProgress } = useScroll(
    mounted
      ? {
          target: containerRef,
          offset: ["start end", "end start"],
        }
      : undefined
  )

  const y = useTransform(scrollYProgress || 0, [0, 1], [0, -100])
  const scale = useTransform(scrollYProgress || 0, [0, 0.5, 1], [0.8, 1.2, 0.8])

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 40,
        y: (e.clientY / window.innerHeight - 0.5) * 40,
      })
    }

    window.addEventListener("mousemove", move)

    return () => window.removeEventListener("mousemove", move)
  }, [])

  const skills = useMemo(
    () => [
      { name: "JavaScript", level: 95, icon: "🟨" },
      { name: "TypeScript", level: 90, icon: "🔷" },
      { name: "React", level: 95, icon: "⚛️" },
      { name: "Next.js", level: 92, icon: "▲" },
      { name: "Node.js", level: 88, icon: "🟢" },
      { name: "MongoDB", level: 87, icon: "🍃" },
      { name: "MySQL", level: 82, icon: "🐬" },
      { name: "Flutter", level: 85, icon: "📱" },
      { name: "Tailwind", level: 94, icon: "🌊" },
      { name: "Docker", level: 78, icon: "🐳" },
    ],
    []
  )

  const Background3D = () => (
    <Canvas camera={{ position: [0, 0, 20] }} className="opacity-20">
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />

      <Float>
        <Sphere args={[2, 64, 64]}>
          <MeshDistortMaterial color="#3b82f6" distort={0.4} speed={2} />
        </Sphere>
      </Float>

      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
    </Canvas>
  )

  if (!mounted) return null

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen bg-black text-white py-20"
    >
      <div className="absolute inset-0">
        <Background3D />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">

        <motion.h2
          style={{
            y,
            scale,
            rotateX: mousePosition.y * 0.2,
            rotateY: mousePosition.x * 0.2,
          }}
          className="text-6xl font-bold text-center mb-20 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
        >
          Skills & Expertise
        </motion.h2>

        <div className="flex flex-wrap justify-center gap-6">

          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              whileHover={{ scale: 1.15 }}
              className="px-6 py-3 rounded-xl border border-white/10 backdrop-blur-md flex items-center gap-3 cursor-pointer"
            >
              <span className="text-2xl">{skill.icon}</span>
              <span className="font-semibold">{skill.name}</span>
              <span className="text-xs text-gray-400">
                {skill.level}%
              </span>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  )
}