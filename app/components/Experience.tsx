"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import { Canvas } from "@react-three/fiber"
import { Float, MeshDistortMaterial, Sphere, OrbitControls } from "@react-three/drei"

export default function Experience() {

  const containerRef = useRef<HTMLDivElement | null>(null)

  const [isMounted, setIsMounted] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 })

  // SAFE HYDRATION FIX
  const { scrollYProgress } = useScroll(
    isMounted
      ? {
          target: containerRef,
          offset: ["start end", "end start"],
        }
      : {}
  )

  const y = useTransform(scrollYProgress, [0, 1], [0, -100])

  useEffect(() => {
    setIsMounted(true)

    setDimensions({
      width: window.innerWidth,
      height: window.innerHeight
    })

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 40,
        y: (e.clientY / window.innerHeight - 0.5) * 40
      })
    }

    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      })
    }

    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("resize", handleResize)
    }

  }, [])

  const jobs = [
    {
      role: "Senior Full Stack Developer",
      company: "Bux Innovations",
      duration: "2022 - Present",
      stack: ["Next.js", "TypeScript", "AWS"],
      description: "Leading full-stack development for high-performance web applications.",
      icon: "💼"
    },
    {
      role: "Full Stack Developer",
      company: "AlphaTech Solutions",
      duration: "2019 - 2022",
      stack: ["React", "Node.js", "MongoDB"],
      description: "Developed scalable web applications for international clients.",
      icon: "⚡"
    },
    {
      role: "Junior Developer",
      company: "TechStart Inc",
      duration: "2018 - 2019",
      stack: ["JavaScript", "HTML/CSS", "PHP"],
      description: "Started career building responsive websites.",
      icon: "🌱"
    }
  ]

  if (!isMounted) return <div className="min-h-screen bg-black" />

  return (
    <section ref={containerRef} className="relative min-h-screen bg-black text-white overflow-hidden py-20">

      <div className="absolute inset-0 z-0 opacity-30">
        <Canvas camera={{ position: [0, 0, 20], fov: 60 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />

          <Float speed={1.5} rotationIntensity={1} floatIntensity={1.5}>
            <Sphere args={[2, 32, 32]} position={[4, 3, -10]}>
              <MeshDistortMaterial
                color="#3b82f6"
                distort={0.4}
                speed={2}
                transparent
                opacity={0.2}
              />
            </Sphere>
          </Float>

          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.2} />
        </Canvas>
      </div>

      <div className="absolute inset-0 z-1 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              x: [Math.random() * dimensions.width, Math.random() * dimensions.width],
              y: [Math.random() * dimensions.height, Math.random() * dimensions.height],
              scale: [0, 1, 0],
              opacity: [0, 0.3, 0],
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity
            }}
            className="absolute w-0.5 h-0.5 bg-blue-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4">

        <motion.div style={{ y }} className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-7xl font-bold"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
              Experience
            </span>
          </motion.h2>
        </motion.div>

        <div className="space-y-8">
          {jobs.map((job, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              style={{
                rotateX: mousePosition.y * 0.3,
                rotateY: mousePosition.x * 0.3
              }}
              className="relative"
            >

              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">

                <div className="flex justify-between items-start">

                  <div>
                    <h3 className="text-2xl font-bold">{job.role}</h3>
                    <p className="text-gray-300">
                      {job.company} • {job.duration}
                    </p>
                  </div>

                  <div className="text-4xl">{job.icon}</div>

                </div>

                <p className="text-gray-400 mt-4">{job.description}</p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {job.stack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-white/10 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>

            </motion.div>

          ))}
        </div>

      </div>

    </section>
  )
}