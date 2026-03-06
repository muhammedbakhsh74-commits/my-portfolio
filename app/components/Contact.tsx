"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export default function Contact() {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) {
    return <div className="min-h-screen bg-black" />
  }

  return (
    <section className="min-h-screen bg-black text-white py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold mb-8"
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
            Contact Me
          </span>
        </motion.h2>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-xl text-gray-400 mb-12"
        >
          Let's create something amazing together!
        </motion.p>

        {/* Contact Methods */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Email */}
          <motion.a
            href="mailto:muhammedbux3505@gmail.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl transition-transform duration-300"
          >
            <div className="text-5xl mb-4">📧</div>
            <h3 className="text-2xl font-bold mb-2">Email</h3>
            <p className="text-gray-400">muhammedbux3505@gmail.com</p>
          </motion.a>

          {/* WhatsApp */}
          <motion.a
            href="https://wa.me/923092303505"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl transition-transform duration-300"
          >
            <div className="text-5xl mb-4">📱</div>
            <h3 className="text-2xl font-bold mb-2">WhatsApp</h3>
            <p className="text-gray-400">+92 309 2303505</p>
          </motion.a>
        </div>
      </div>
    </section>
  )
}