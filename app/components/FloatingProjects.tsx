"use client"

import { motion } from "framer-motion"
import { useRef, useState, useEffect, useMemo } from "react"

export default function FloatingProjects() {
  const [isMounted, setIsMounted] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 })

  useEffect(() => {
    setIsMounted(true)
    setDimensions({ width: window.innerWidth, height: window.innerHeight })

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      })
    }
    const handleResize = () => setDimensions({ width: window.innerWidth, height: window.innerHeight })

    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("resize", handleResize)
    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  const projects = [
    {
      id: 1,
      title: "AI-Powered Analytics",
      description: "Real-time data visualization with machine learning",
      tech: ["Python", "TensorFlow", "React", "D3.js"],
      color: "from-blue-500 to-cyan-500",
      icon: "🤖",
      gradient: "linear-gradient(135deg, #3b82f6, #06b6d4)"
    },
    {
      id: 2,
      title: "E-Commerce Platform",
      description: "Scalable microservices architecture for online retail",
      tech: ["Next.js", "Node.js", "MongoDB", "Redis"],
      color: "from-purple-500 to-pink-500",
      icon: "🛍️",
      gradient: "linear-gradient(135deg, #8b5cf6, #ec4899)"
    },
    {
      id: 3,
      title: "Healthcare Dashboard",
      description: "Telemedicine platform with real-time consultations",
      tech: ["React", "Flask", "PostgreSQL", "WebRTC"],
      color: "from-green-500 to-emerald-500",
      icon: "🏥",
      gradient: "linear-gradient(135deg, #10b981, #059669)"
    },
    {
      id: 4,
      title: "Blockchain Wallet",
      description: "Secure cryptocurrency wallet with multi-chain support",
      tech: ["Solidity", "Web3.js", "TypeScript", "Ethers"],
      color: "from-orange-500 to-red-500",
      icon: "🔗",
      gradient: "linear-gradient(135deg, #f97316, #ef4444)"
    },
    {
      id: 5,
      title: "Travel Booking System",
      description: "End-to-end travel platform with AI recommendations",
      tech: ["Vue.js", "Django", "Elasticsearch", "AWS"],
      color: "from-indigo-500 to-purple-500",
      icon: "✈️",
      gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)"
    },
    {
      id: 6,
      title: "Social Media App",
      description: "Real-time social platform with live streaming",
      tech: ["Flutter", "Firebase", "GraphQL", "Socket.io"],
      color: "from-pink-500 to-rose-500",
      icon: "📱",
      gradient: "linear-gradient(135deg, #ec4899, #f43f5e)"
    }
  ]

  // Precompute floating background dots for stability
  const floatingDots = useMemo(() => {
    return [...Array(50)].map(() => ({
      x: [Math.random() * dimensions.width, Math.random() * dimensions.width, Math.random() * dimensions.width],
      y: [Math.random() * dimensions.height, Math.random() * dimensions.height, Math.random() * dimensions.height],
      scale: [0, 1, 0],
      opacity: [0, 0.5, 0],
      duration: 10 + Math.random() * 10,
      delay: Math.random() * 5,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`
    }))
  }, [dimensions])

  if (!isMounted) {
    return <div className="min-h-screen bg-black" />
  }

  return (
    <section ref={containerRef} className="relative py-20 overflow-hidden bg-black">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 via-purple-900/20 to-pink-900/20" />
      
      <div className="absolute inset-0 overflow-hidden">
        {floatingDots.map((dot, i) => (
          <motion.div
            key={i}
            animate={{ x: dot.x, y: dot.y, scale: dot.scale, opacity: dot.opacity }}
            transition={{ duration: dot.duration, repeat: Infinity, delay: dot.delay }}
            className="absolute w-1 h-1 bg-blue-500/30 rounded-full"
            style={{ left: dot.left, top: dot.top }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <motion.div
          style={{ rotateX: mousePosition.y * 0.1, rotateY: mousePosition.x * 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05, rotateY: 10, rotateX: 5, transition: { duration: 0.3 } }}
              animate={{ y: [0, -15, 0] }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                y: { duration: 4 + index, repeat: Infinity, ease: "easeInOut", delay: index * 0.5 }
              }}
              onHoverStart={() => setHoveredProject(project.id)}
              onHoverEnd={() => setHoveredProject(null)}
              className="relative group cursor-pointer"
              style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
            >
              {/* Gradient Background */}
              <motion.div
                animate={{
                  scale: hoveredProject === project.id ? [1, 1.2, 1] : 1,
                  rotate: hoveredProject === project.id ? [0, 180, 360] : 0
                }}
                transition={{ duration: 2, repeat: hoveredProject === project.id ? Infinity : 0 }}
                className={`absolute inset-0 bg-gradient-to-r ${project.color} rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity`}
              />

              {/* Project Card */}
              <div
                className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 overflow-hidden"
                style={{
                  boxShadow: hoveredProject === project.id
                    ? `0 30px 60px -15px ${project.gradient.split(', ')[1]}80`
                    : '0 20px 40px -15px rgba(0,0,0,0.5)'
                }}
              >
                <motion.div
                  animate={{
                    background: [
                      `linear-gradient(90deg, transparent, ${project.gradient.split(', ')[1]}, transparent)`,
                      `linear-gradient(180deg, transparent, ${project.gradient.split(', ')[1]}, transparent)`,
                      `linear-gradient(270deg, transparent, ${project.gradient.split(', ')[1]}, transparent)`,
                      `linear-gradient(360deg, transparent, ${project.gradient.split(', ')[1]}, transparent)`
                    ]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute inset-0 opacity-20"
                />

                <motion.div
                  animate={{
                    rotate: hoveredProject === project.id ? [0, 15, -15, 0] : 0,
                    scale: hoveredProject === project.id ? [1, 1.2, 1] : 1
                  }}
                  transition={{ duration: 0.5 }}
                  className="text-5xl mb-4 relative"
                >
                  <span className="relative z-10">{project.icon}</span>
                  <motion.div
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 bg-white rounded-full blur-xl"
                  />
                </motion.div>

                <motion.h3
                  animate={{ color: hoveredProject === project.id ? project.gradient.split(', ')[1] : '#ffffff' }}
                  className="text-2xl font-bold mb-2"
                >
                  {project.title}
                </motion.h3>

                <p className="text-gray-400 mb-4 text-sm">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      whileHover={{ scale: 1.1, y: -2 }}
                      className="px-2 py-1 text-xs bg-white/10 backdrop-blur-sm rounded-full border border-white/20"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex-1 px-4 py-2 rounded-xl bg-gradient-to-r ${project.color} text-white text-sm font-semibold relative overflow-hidden`}
                  >
                    <span className="relative z-10">Live Demo</span>
                    <motion.div
                      animate={{ x: ["-100%", "200%"] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 bg-white/20 skew-x-12"
                    />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-semibold hover:bg-white/20 transition"
                  >
                    Code
                  </motion.button>
                </div>

                {hoveredProject === project.id && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 pointer-events-none">
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        animate={{ x: [Math.random() * 200 - 100, Math.random() * 200 - 100], y: [Math.random() * 200 - 100, Math.random() * 200 - 100], scale: [0, 1, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                        className="absolute w-1 h-1 bg-white rounded-full"
                        style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
                      />
                    ))}
                  </motion.div>
                )}
              </div>

              {/* Floating background decorations */}
              <motion.div
                animate={{ y: [0, -30, 0], rotate: [0, 360] }}
                transition={{ duration: 8, repeat: Infinity, delay: index * 0.5 }}
                className="absolute -top-4 -right-4 w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 opacity-30 blur-md"
              />
              
              <motion.div
                animate={{ y: [0, 30, 0], rotate: [360, 0] }}
                transition={{ duration: 10, repeat: Infinity, delay: index * 0.7 }}
                className="absolute -bottom-4 -left-4 w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 opacity-20 blur-lg"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}