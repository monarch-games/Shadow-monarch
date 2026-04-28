"use client"

import React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface StatusWindowProps {
  title?: string
  children: React.ReactNode
  className?: string
}

export const StatusWindow = ({ title, children, className }: StatusWindowProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, skewX: 10 }}
      animate={{ opacity: 1, scale: 1, skewX: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cn(
        "relative p-4 bg-shadow-black/80 system-border backdrop-blur-md",
        className
      )}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-system-blue" />
        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-system-blue" />
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-system-blue" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-system-blue" />
      </div>
      
      {title && (
        <div className="mb-4 border-b border-system-blue/30 pb-2">
          <h2 className="text-xl font-bold tracking-widest text-system-blue system-glow-text uppercase">
            {title}
          </h2>
        </div>
      )}
      
      <div className="relative z-10">
        {children}
      </div>
      
      <div className="scanline opacity-20" />
    </motion.div>
  )
}
