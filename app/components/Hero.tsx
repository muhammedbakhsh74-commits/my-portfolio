"use client"

import { motion } from "framer-motion"
import { useEffect, useState, useMemo } from "react"

interface Particle {
  x: number
  y: number
  delay: number
  duration: number
}

export default function Hero() {
  const [isMounted, setIsMounted] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 })

  // Generate particles only once
  const particles: Particle[] = useMemo(() => {
    if (typeof window === "undefined") return []
    return [...Array(20)].map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      delay: Math.random() * 5,
      duration: 10 + Math.random() * 10,
    }))
  }, [])

  useEffect(() => {
    setIsMounted(true)
    setDimensions({ width: window.innerWidth, height: window.innerHeight })

    const mouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", mouseMove)
    return () => window.removeEventListener("mousemove", mouseMove)
  }, [])

  if (!isMounted) {
    return (
      <section className="relative flex flex-col justify-center items-center text-white min-h-screen z-10 px-4 bg-black">
        <div className="w-96 h-32 bg-white/5 animate-pulse rounded-lg" />
        <div className="w-64 h-8 bg-white/5 animate-pulse rounded-lg mt-4" />
        <div className="flex gap-4 mt-6">
          <div className="w-32 h-12 bg-white/5 animate-pulse rounded-xl" />
          <div className="w-32 h-12 bg-white/5 animate-pulse rounded-xl" />
        </div>
      </section>
    )
  }

  return (
    <>
      {/* Custom Cursor */}
      <motion.div
        className="fixed w-8 h-8 pointer-events-none z-50 mix-blend-difference hidden lg:block"
        animate={{ x: mousePosition.x - 16, y: mousePosition.y - 16 }}
        transition={{ type: "spring", mass: 0.6 }}
      >
        <div className="w-full h-full bg-white rounded-full opacity-50 scale-150 animate-pulse" />
      </motion.div>

      <section className="relative flex flex-col justify-center items-center text-white min-h-screen z-10 px-4 overflow-hidden bg-black">
        {/* Floating Background Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {particles.map((particle, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-blue-500/20 rounded-full"
              style={{ left: particle.x, top: particle.y }}
              animate={{
                x: [0, (Math.random() - 0.5) * 200],
                y: [0, (Math.random() - 0.5) * 200],
                scale: [1, 1.5, 1],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                ease: "linear",
                delay: particle.delay,
              }}
            />
          ))}
        </div>

        {/* Glassmorphism Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl max-w-4xl w-full mx-4"
        >
          {/* Animated Border */}
          <motion.div
            animate={{
              boxShadow: [
                "0 0 0 0 rgba(59, 130, 246, 0)",
                "0 0 0 4px rgba(59, 130, 246, 0.3)",
                "0 0 0 8px rgba(59, 130, 246, 0)",
              ],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 rounded-3xl"
          />

          {/* Name Gradient */}
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold text-center relative"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 animate-gradient bg-[length:200%]">
              Muhammad Bux
            </span>
          </motion.h1>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative mt-4"
          >
            <motion.p
              animate={{
                textShadow: [
                  "0 0 20px rgba(59, 130, 246, 0)",
                  "0 0 30px rgba(59, 130, 246, 0.5)",
                  "0 0 20px rgba(59, 130, 246, 0)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="text-xl md:text-2xl text-blue-400 text-center font-light tracking-wide"
            >
              Full Stack Developer | 5 Years Experience
            </motion.p>

            {/* Rotating Badge */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-12 -right-12 w-24 h-24 hidden md:block"
            >
              <div
                className="w-full h-full rounded-full border-2 border-blue-500/30 border-t-blue-500"
                style={{ animation: "spin 8s linear infinite" }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs font-bold bg-blue-500/20 backdrop-blur-sm px-2 py-1 rounded-full">
                  5+ Years
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex justify-center gap-8 mt-8"
          >
            {[
              { number: "50+", label: "Projects" },
              { number: "30+", label: "Clients" },
              { number: "5+", label: "Years" },
            ].map((stat, i) => (
              <motion.div key={i} whileHover={{ scale: 1.1 }} className="text-center">
                <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  {stat.number}
                </div>
                <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
          >
            <motion.a
              href="https://wa.me/923092303505"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-8 py-4 rounded-xl overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-green-500 to-green-600" />
              <span className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative flex items-center gap-2 text-white font-semibold">
                WhatsApp Me
              </span>
            </motion.a>

            <motion.a
              href="mailto:muhammedbux3505@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-8 py-4 rounded-xl overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-600" />
              <span className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative flex items-center gap-2 text-white font-semibold">
                Hire Me
              </span>
            </motion.a>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center"
            >
              <motion.div
                animate={{ height: ["20%", "80%", "20%"] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1 bg-gradient-to-b from-blue-400 to-purple-400 rounded-full mt-2"
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Floating Tech Icons */}
        <div className="absolute bottom-20 left-10 hidden lg:block">
          {['React', 'Node.js', 'TypeScript', 'Next.js'].map((tech, i) => (
            <motion.div
              key={tech}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 + i * 0.2 }}
              whileHover={{ scale: 1.1, x: 10 }}
              className="mb-3 bg-white/5 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-sm"
            >
              {tech}
            </motion.div>
          ))}
        </div>

        <div className="absolute bottom-20 right-10 hidden lg:block">
          {['Flutter', 'MongoDB', 'Python', 'AWS'].map((tech, i) => (
            <motion.div
              key={tech}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2 + i * 0.2 }}
              whileHover={{ scale: 1.1, x: -10 }}
              className="mb-3 bg-white/5 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-sm text-right"
            >
              {tech}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Keyframes */}
      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </>
  )
}