"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageCircle, Send, X, MessageSquare } from "lucide-react"
import { cn } from "@/lib/utils"

export const HologramChat = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { id: 1, text: "System: Welcome, Player. How can I assist you today?", sender: "system" }
  ])
  const [inputValue, setInputValue] = useState("")

  const handleSend = () => {
    if (!inputValue.trim()) return
    const userMsg = inputValue
    setMessages(prev => [...prev, { id: Date.now(), text: userMsg, sender: "user" }])
    setInputValue("")
    
    // Simple auto-reply
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        text: "Redirecting to WhatsApp for real-time support...", 
        sender: "system" 
      }])
      
      // Open WhatsApp with pre-filled message
      const whatsappUrl = `https://wa.me/6582013679?text=${encodeURIComponent("Hello, I have an inquiry about: " + userMsg)}`
      window.open(whatsappUrl, "_blank")
    }, 1000)
  }

  return (
    <div className="fixed bottom-8 right-8 z-[150]">
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 100, rotateY: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotateY: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 100, rotateY: 20 }}
            className="w-80 h-96 bg-system-blue/10 border border-system-blue/50 backdrop-blur-xl rounded-lg flex flex-col shadow-[0_0_30px_rgba(0,242,255,0.2)] overflow-hidden"
            style={{ perspective: "1000px" }}
          >
            {/* Header */}
            <div className="p-3 border-b border-system-blue/30 flex justify-between items-center bg-system-blue/20">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-system-blue animate-pulse rounded-full" />
                <span className="text-xs font-bold tracking-widest uppercase text-system-blue">System Chat</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-system-blue hover:text-white transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
              {messages.map((msg) => (
                <div key={msg.id} className={cn("flex flex-col", msg.sender === "user" ? "items-end" : "items-start")}>
                  <div className={cn(
                    "max-w-[80%] p-2 rounded text-[10px] uppercase tracking-tighter",
                    msg.sender === "user" 
                      ? "bg-system-blue text-shadow-black" 
                      : "bg-shadow-black/50 border border-system-blue/30 text-system-blue"
                  )}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp Direct Link */}
            <div className="px-4 py-2 bg-green-500/10 border-t border-green-500/30">
                <a 
                    href="https://wa.me/6582013679" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 text-[10px] text-green-400 font-bold uppercase"
                >
                    <MessageSquare size={12} /> Contact via WhatsApp (658) 201-3679
                </a>
            </div>

            {/* Input */}
            <div className="p-3 border-t border-system-blue/30 flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Type a message..."
                className="flex-1 bg-transparent border-b border-system-blue/30 text-xs text-system-blue placeholder:text-system-blue/50 outline-none focus:border-system-blue"
              />
              <button onClick={handleSend} className="text-system-blue">
                <Send size={18} />
              </button>
            </div>

            {/* Hologram Effects */}
            <div className="scanline opacity-10" />
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-system-blue/5 to-transparent opacity-20" />
          </motion.div>
        ) : (
          <motion.button
            whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(0,242,255,0.5)" }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="w-14 h-14 bg-shadow-black border-2 border-system-blue rounded-full flex items-center justify-center text-system-blue shadow-[0_0_15px_rgba(0,242,255,0.3)]"
          >
            <MessageCircle size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
