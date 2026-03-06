"use client";

import { useRef, useState, useEffect, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, OrbitControls } from "@react-three/drei";
import { motion, useMotionValue, useTransform } from "framer-motion";

import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 });

  useEffect(() => {
    setIsMounted(true);
    setDimensions({ width: window.innerWidth, height: window.innerHeight });

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 40,
        y: (e.clientY / window.innerHeight - 0.5) * 40,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Precompute random positions for particles once
  const particles = useMemo(() => {
    return [...Array(50)].map(() => ({
      x: Math.random() * dimensions.width,
      y: Math.random() * dimensions.height,
      size: Math.random() * 1.5 + 0.5,
      delay: Math.random() * 5,
    }));
  }, [dimensions]);

  const Background3D = () => (
    <Canvas camera={{ position: [0, 0, 20], fov: 60 }} className="absolute inset-0 opacity-20">
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />

      <Float speed={1.5} rotationIntensity={1} floatIntensity={1.5}>
        <Sphere args={[2, 64, 64]} position={[4, 3, -10]}>
          <MeshDistortMaterial color="#3b82f6" distort={0.4} speed={2} transparent opacity={0.2} />
        </Sphere>
      </Float>

      <Float speed={2} rotationIntensity={1.5} floatIntensity={1}>
        <Sphere args={[1.5, 32, 32]} position={[-5, -2, -12]}>
          <MeshDistortMaterial color="#8b5cf6" distort={0.6} wireframe transparent opacity={0.15} />
        </Sphere>
      </Float>

      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.2} />
    </Canvas>
  );

  if (!isMounted) return <div className="min-h-screen bg-black" />;

  return (
    <main ref={containerRef} className="relative min-h-screen bg-black text-white overflow-x-hidden">
      {/* 3D Background */}
      <Background3D />

      {/* Unified Floating Particles */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {particles.map((p, i) => (
          <motion.div
            key={i}
            animate={{
              x: [p.x, Math.random() * dimensions.width, Math.random() * dimensions.width],
              y: [p.y, Math.random() * dimensions.height, Math.random() * dimensions.height],
              scale: [0, 1, 0],
              opacity: [0, 0.3, 0],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              delay: p.delay,
            }}
            className="absolute w-0.5 h-0.5 bg-blue-400/30 rounded-full"
            style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        <Hero />
        <div className="absolute top-1/2 right-10 w-96 h-96 hidden lg:block">
          {/* Optional floating projects */}
          <motion.div animate={{ rotateY: mousePosition.x * 0.05, rotateX: mousePosition.y * 0.05 }}>
            {/* Replace with your FloatingProjects component */}
          </motion.div>
        </div>

        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
        <Footer />
      </div>

      {/* Custom Cursor */}
      <div className="hidden lg:block fixed w-5 h-5 pointer-events-none z-50 mix-blend-difference">
        <div className="w-full h-full bg-white rounded-full animate-ping" />
      </div>
    </main>
  );
}