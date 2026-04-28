"use client"

import React, { useEffect, useState } from "react"
import { motion, useSpring, useTransform } from "framer-motion"

export const ShadowBackground = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const springX = useSpring(mousePosition.x, { stiffness: 50, damping: 20 })
  const springY = useSpring(mousePosition.y, { stiffness: 50, damping: 20 })

  const translateX = useTransform(springX, [0, 1920], [20, -20])
  const translateY = useTransform(springY, [0, 1080], [20, -20])

  return (
    <div className="fixed inset-0 -z-10 bg-shadow-black overflow-hidden">
      <motion.div
        style={{ x: translateX, y: translateY }}
        className="absolute inset-[-10%] opacity-30"
      >
        <div className="absolute inset-0 bg-gradient-radial from-shadow-navy via-transparent to-transparent opacity-50" />
        {/* Abstract Shadow Shapes */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-system-blue/5 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-[800px] h-[800px] bg-shadow-navy/20 rounded-full blur-[150px]" />
      </motion.div>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-20 pointer-events-none" />
    </div>
  )
}
