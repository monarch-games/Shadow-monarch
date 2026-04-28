"use client"

import React from "react"
import { motion, HTMLMotionProps } from "framer-motion"
import { cn } from "@/lib/utils"

interface LevelUpButtonProps extends HTMLMotionProps<"button"> {
  children: React.ReactNode
}

export const LevelUpButton = ({ children, className, ...props }: LevelUpButtonProps) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "relative px-6 py-2 bg-system-blue/10 text-system-blue border border-system-blue",
        "font-bold uppercase tracking-tighter hover:bg-system-blue hover:text-shadow-black",
        "transition-all duration-200 level-up-flare",
        className
      )}
      {...props}
    >
      <span className="relative z-10">{children}</span>
    </motion.button>
  )
}
