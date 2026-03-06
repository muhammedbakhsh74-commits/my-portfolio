"use client"

import { motion, useTransform, useMotionValue } from "framer-motion"
import { useRef, useState, useEffect, useMemo } from "react"

export default function Footer() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [isMounted, setIsMounted] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear())
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 })

  // motion values
  const scrollYProgress = useMotionValue(0)
  const y = useTransform(scrollYProgress, [0, 1], [100, 0])
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 1])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1])

  useEffect(() => {
    setIsMounted(true)
    setDimensions({ width: window.innerWidth, height: window.innerHeight })

    // mouse tracking
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      })
    }
    window.addEventListener("mousemove", handleMouseMove)

    // resize tracking
    const handleResize = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight })
    }
    window.addEventListener("resize", handleResize)

    // interval for year
    const interval = setInterval(() => {
      setCurrentYear(new Date().getFullYear())
    }, 60000)

    // scroll listener only on client
    const handleScroll = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        const scrollTop = window.scrollY || window.pageYOffset
        const docHeight = document.body.scrollHeight - window.innerHeight
        const progress = Math.min(Math.max(scrollTop / docHeight, 0), 1)
        scrollYProgress.set(progress)
      }
    }
    window.addEventListener("scroll", handleScroll)
    handleScroll() // initialize

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("scroll", handleScroll)
      clearInterval(interval)
    }
  }, [])

  const quickLinks = [
    { name: "About", href: "#about", icon: "👤" },
    { name: "Experience", href: "#experience", icon: "💼" },
    { name: "Projects", href: "#work", icon: "🚀" },
    { name: "Contact", href: "#contact", icon: "📧" }
  ]

  const socialLinks = [
    { name: "GitHub", href: "https://github.com/muhammadbux", icon: "🐙", color: "hover:text-gray-300" },
    { name: "LinkedIn", href: "https://linkedin.com/in/muhammadbux", icon: "🔗", color: "hover:text-blue-400" },
    { name: "Twitter", href: "https://twitter.com/muhammadbux", icon: "🐦", color: "hover:text-blue-300" },
    { name: "WhatsApp", href: "https://wa.me/923092303505", icon: "📱", color: "hover:text-green-400" }
  ]

  const floatingDots = useMemo(() => {
    return [...Array(30)].map(() => ({
      x: [Math.random() * dimensions.width, Math.random() * dimensions.width],
      y: [Math.random() * 200 - 100, Math.random() * 200 - 100],
      scale: [0, 1, 0],
      opacity: [0, 0.3, 0],
      duration: 8 + Math.random() * 8,
      delay: Math.random() * 5,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`
    }))
  }, [dimensions])

  if (!isMounted) return <div className="min-h-[300px] bg-black" />

  return (
    <footer ref={containerRef} className="relative bg-black text-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 via-purple-900/10 to-transparent" />
      <div className="absolute inset-0 overflow-hidden">
        {floatingDots.map((dot, i) => (
          <motion.div
            key={i}
            animate={{ x: dot.x, y: dot.y, scale: dot.scale, opacity: dot.opacity }}
            transition={{ duration: dot.duration, repeat: Infinity, delay: dot.delay }}
            className="absolute w-0.5 h-0.5 bg-blue-400/30 rounded-full"
            style={{ left: dot.left, top: dot.top }}
          />
        ))}
      </div>

      <motion.div style={{ y, opacity, scale }} className="relative z-10 max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-2xl font-bold text-blue-400 mb-2">Muhammad Bux</h3>
            <p className="text-sm text-gray-400">
              Full Stack Developer building modern web apps with Next.js, React & Three.js.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-blue-400">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map(link => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-400 hover:text-white flex gap-2">
                    <span>{link.icon}</span> {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-purple-400">Connect</h4>
            <ul className="space-y-2">
              {socialLinks.map(link => (
                <li key={link.name}>
                  <a href={link.href} target="_blank" className={`text-gray-400 ${link.color} flex gap-2`}>
                    <span>{link.icon}</span> {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-pink-400">Contact</h4>
            <a href="mailto:muhammedbux3505@gmail.com" className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg text-sm">
              Hire Me
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-400 text-sm">© {currentYear} Muhammad Bux</div>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-sm text-gray-400 hover:text-white">
            Back to Top ↑
          </button>
        </div>
      </motion.div>
    </footer>
  )
}