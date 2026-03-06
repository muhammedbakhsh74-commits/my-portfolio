"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import { Canvas } from "@react-three/fiber"
import { Float, MeshDistortMaterial, Sphere, OrbitControls } from "@react-three/drei"

export default function Projects() {

  const containerRef = useRef<HTMLDivElement | null>(null)

  const [isMounted, setIsMounted] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 })

  // SAFE SCROLL FIX
  const { scrollYProgress } = useScroll(
    isMounted
      ? {
          target: containerRef,
          offset: ["start end", "end start"],
        }
      : {}
  )

  const y = useTransform(scrollYProgress, [0, 1], [0, -100])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8])
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [0, 10, 0])

  useEffect(() => {
    setIsMounted(true)

    setDimensions({
      width: window.innerWidth,
      height: window.innerHeight
    })

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 30,
        y: (e.clientY / window.innerHeight - 0.5) * 30
      })
    }

    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  const projects = [
    {
      id: 1,
      title: "Crypto Dashboard",
      description: "Real-time crypto tracking with live prices and charts",
      live: "https://crypto-dashboard-demo.vercel.app",
      repo: "https://github.com/muhammadbux/crypto-dashboard",
      tech: ["React", "D3.js", "WebSocket"],
      color: "from-yellow-500 to-orange-500",
      icon: "📈",
    },
    {
      id: 2,
      title: "E-Commerce Store",
      description: "Full stack e-commerce with payments",
      live: "https://bux-ecommerce.vercel.app",
      repo: "https://github.com/muhammadbux/ecommerce-store",
      tech: ["Next.js", "Stripe", "MongoDB"],
      color: "from-green-500 to-emerald-500",
      icon: "🛒",
    },
    {
      id: 3,
      title: "Portfolio Website",
      description: "3D portfolio with glassmorphism",
      live: "https://muhammadbux-portfolio.vercel.app",
      repo: "https://github.com/muhammadbux/portfolio",
      tech: ["Next.js", "Three.js", "Framer Motion"],
      color: "from-blue-500 to-purple-500",
      icon: "👨‍💻",
    },
    {
      id: 4,
      title: "Task Manager App",
      description: "Productivity app with auth and CRUD",
      live: "https://taskmanager-bux.vercel.app",
      repo: "https://github.com/muhammadbux/task-manager",
      tech: ["React", "Node.js", "PostgreSQL"],
      color: "from-pink-500 to-rose-500",
      icon: "✅",
    },
    {
      id: 5,
      title: "Travel Booking System",
      description: "Travel booking with flight/hotel search",
      live: "https://travel-bux.vercel.app",
      repo: "https://github.com/muhammadbux/travel-booking",
      tech: ["Vue.js", "Django", "Redis"],
      color: "from-cyan-500 to-blue-500",
      icon: "✈️",
    }
  ]

  const Background3D = () => {
    return (
      <Canvas camera={{ position: [0, 0, 15], fov: 60 }} className="opacity-30">
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />

        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
          <Sphere args={[2, 64, 64]} position={[3, 2, -10]}>
            <MeshDistortMaterial
              color="#3b82f6"
              distort={0.4}
              speed={2}
              transparent
              opacity={0.2}
            />
          </Sphere>
        </Float>

        <Float speed={1.5} rotationIntensity={1.5} floatIntensity={1}>
          <Sphere args={[1.5, 32, 32]} position={[-4, -2, -8]}>
            <MeshDistortMaterial
              color="#8b5cf6"
              distort={0.6}
              wireframe
              transparent
              opacity={0.15}
            />
          </Sphere>
        </Float>

        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.2} />
      </Canvas>
    )
  }

  if (!isMounted) {
    return <div className="min-h-screen bg-black" />
  }

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen bg-black text-white overflow-hidden py-20"
    >
      <div className="absolute inset-0 z-0">
        <Background3D />
      </div>

      <div className="absolute inset-0 z-1 pointer-events-none">
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              x: [
                Math.random() * dimensions.width,
                Math.random() * dimensions.width,
                Math.random() * dimensions.width
              ],
              y: [
                Math.random() * dimensions.height,
                Math.random() * dimensions.height,
                Math.random() * dimensions.height
              ],
              scale: [0, 1, 0],
              opacity: [0, 0.3, 0],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
            className="absolute w-0.5 h-0.5 bg-blue-500/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <motion.div
          style={{ y, scale, rotateX }}
          className="text-center mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{
              rotateX: mousePosition.y * 0.2,
              rotateY: mousePosition.x * 0.2,
            }}
            className="text-6xl md:text-7xl font-bold relative inline-block"
          >
            <motion.div
              animate={{
                scale: [1, 1.5, 1],
                rotate: [0, 180, 360],
              }}
              transition={{ duration: 10, repeat: Infinity }}
              className="absolute -inset-20 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-full blur-3xl"
            />

            <span className="relative bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 animate-gradient">
              My Projects
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-400 mt-4"
          >
            Real-world applications I've built 🚀
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                y: {
                  duration: 4 + index,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.3
                }
              }}
              onHoverStart={() => setHoveredProject(project.id)}
              onHoverEnd={() => setHoveredProject(null)}
              className="relative group"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${project.color} rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity`} />

              <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 overflow-hidden">
                <div className="text-5xl mb-4">{project.icon}</div>

                <h3 className="text-2xl font-bold mb-2">{project.title}</h3>

                <p className="text-gray-400 mb-4 text-sm">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="px-2 py-1 text-xs bg-white/10 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <a
                    href={project.live}
                    target="_blank"
                    className="flex-1 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-semibold text-center"
                  >
                    Live Demo
                  </a>

                  <a
                    href={project.repo}
                    target="_blank"
                    className="px-4 py-2 rounded-xl bg-white/10 text-white text-sm font-semibold"
                  >
                    Repo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 8s ease infinite;
        }
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </section>
  )
}