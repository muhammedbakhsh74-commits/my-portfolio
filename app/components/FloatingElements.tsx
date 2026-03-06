"use client"

import { motion } from "framer-motion"
import { useEffect, useState, useMemo } from "react"

export default function FloatingElements() {
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 })

  // Update dimensions on window resize
  useEffect(() => {
    setDimensions({ width: window.innerWidth, height: window.innerHeight })
    const handleResize = () =>
      setDimensions({ width: window.innerWidth, height: window.innerHeight })
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Generate random positions & animations once
  const circles = useMemo(() => {
    return [...Array(8)].map(() => ({
      width: Math.random() * 300 + 100,
      height: Math.random() * 300 + 100,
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
      rotate: [0, 180, 360],
      scale: [1, 1.2, 0.8, 1],
      duration: 20 + Math.random() * 10
    }))
  }, [dimensions])

  const lines = useMemo(() => {
    return [...Array(5)].map(() => ({
      width: Math.random() * 500 + 200,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      rotate: [0, 360],
      scale: [1, 1.5, 1],
      duration: 15 + Math.random() * 10
    }))
  }, [])

  const dots = useMemo(() => {
    return [...Array(20)].map(() => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      x: [0, Math.random() * 100 - 50],
      y: [0, Math.random() * 100 - 50],
      scale: [0, 1, 0],
      opacity: [0, 0.5, 0],
      duration: 5 + Math.random() * 5,
      delay: Math.random() * 2
    }))
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-[5] overflow-hidden">
      {circles.map((circle, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-3xl"
          style={{ width: circle.width, height: circle.height }}
          animate={{ x: circle.x, y: circle.y, scale: circle.scale, rotate: circle.rotate }}
          transition={{ duration: circle.duration, repeat: Infinity, ease: "linear" }}
        />
      ))}

      {lines.map((line, i) => (
        <motion.div
          key={`line-${i}`}
          className="absolute h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"
          style={{ width: line.width, top: line.top, left: line.left }}
          animate={{ rotate: line.rotate, scale: line.scale }}
          transition={{ duration: line.duration, repeat: Infinity, ease: "linear" }}
        />
      ))}

      {dots.map((dot, i) => (
        <motion.div
          key={`dot-${i}`}
          className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
          style={{ left: dot.left, top: dot.top }}
          animate={{ scale: dot.scale, opacity: dot.opacity, x: dot.x, y: dot.y }}
          transition={{ duration: dot.duration, repeat: Infinity, delay: dot.delay }}
        />
      ))}
    </div>
  )
}