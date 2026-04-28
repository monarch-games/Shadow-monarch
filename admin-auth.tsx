"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { StatusWindow } from "./status-window"
import { LevelUpButton } from "./level-up-button"
import { useStore } from "@/store/useStore"
import { useAdmin } from "@/hooks/useAdmin"
import { CheckCircle, Terminal, LogOut } from "lucide-react"

export const AdminDashboard = () => {
  const { isAdmin, setAdmin } = useAdmin()
  const [showPopup, setShowPopup] = useState(true)
  const [code, setCode] = useState("")
  const { orders, approveOrder } = useStore()

  const handleLogin = () => {
    if (code === "7784") {
      setAdmin(true)
      setShowPopup(false)
    } else {
      alert("Invalid Access Code. Access Denied.")
      setCode("")
    }
  }

  if (!isAdmin && !showPopup) return null

  return (
    <>
      <AnimatePresence>
        {showPopup && !isAdmin && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-shadow-black/95">
            <motion.div
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="w-full max-w-md"
            >
              <StatusWindow title="System Admin Access">
                <div className="space-y-6 py-4">
                  <p className="text-[10px] text-system-blue/70 uppercase tracking-widest text-center">
                    Enter the verification code to access the shadow monarch&apos;s dashboard.
                  </p>
                  <input
                    type="password"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                    placeholder="ENTER CODE"
                    className="w-full bg-transparent border-b-2 border-system-blue p-2 text-center text-2xl tracking-[1em] text-system-blue outline-none focus:border-white transition-colors"
                    autoFocus
                  />
                  <div className="flex gap-4">
                    <LevelUpButton onClick={handleLogin} className="flex-1">Verify</LevelUpButton>
                    <button 
                      onClick={() => setShowPopup(false)}
                      className="flex-1 text-[10px] uppercase text-system-blue/50 hover:text-system-blue"
                    >
                      Return to Shop
                    </button>
                  </div>
                </div>
              </StatusWindow>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isAdmin && (
          <div className="fixed inset-0 z-[200] bg-shadow-black overflow-y-auto p-8">
            <div className="max-w-6xl mx-auto space-y-8">
              <div className="flex justify-between items-end border-b border-system-blue/30 pb-4">
                <div>
                  <h1 className="text-4xl font-bold text-system-blue system-glow-text uppercase tracking-tighter flex items-center gap-4">
                    <Terminal size={32} />
                    Admin Dashboard
                  </h1>
                  <p className="text-[10px] text-system-blue/50 uppercase tracking-widest mt-2">Shadow Monarch Control Panel</p>
                </div>
                <button 
                  onClick={() => setAdmin(false)}
                  className="text-system-blue border border-system-blue px-4 py-1 text-xs hover:bg-system-blue hover:text-shadow-black transition-all flex items-center gap-2"
                >
                  <LogOut size={14} /> Logout
                </button>
              </div>

              <div className="grid grid-cols-1 gap-6">
                <StatusWindow title="Pending Orders">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs uppercase tracking-tighter">
                      <thead>
                        <tr className="border-b border-system-blue/30 text-system-blue/50">
                          <th className="py-4 px-2">Order ID</th>
                          <th className="py-4 px-2">Product</th>
                          <th className="py-4 px-2">Package</th>
                          <th className="py-4 px-2">Price</th>
                          <th className="py-4 px-2">Date</th>
                          <th className="py-4 px-2 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-system-blue/10">
                        {orders.filter(o => o.status === 'pending').map((order) => (
                          <tr key={order.id} className="hover:bg-system-blue/5 transition-colors">
                            <td className="py-4 px-2 font-mono text-[10px] text-system-blue">{order.id}</td>
                            <td className="py-4 px-2">{order.productName}</td>
                            <td className="py-4 px-2">{order.packageName}</td>
                            <td className="py-4 px-2">{order.price}</td>
                            <td className="py-4 px-2 opacity-50">{new Date(order.timestamp).toLocaleString()}</td>
                            <td className="py-4 px-2 text-right">
                              <button 
                                onClick={() => approveOrder(order.id)}
                                className="inline-flex items-center gap-1 text-green-400 hover:text-green-300 transition-colors"
                              >
                                <CheckCircle size={14} />
                                Approve
                              </button>
                            </td>
                          </tr>
                        ))}
                        {orders.filter(o => o.status === 'pending').length === 0 && (
                          <tr>
                            <td colSpan={6} className="py-12 text-center text-system-blue/30 italic">No pending orders in the system.</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </StatusWindow>

                <StatusWindow title="Processed History">
                   <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs uppercase tracking-tighter opacity-70">
                      <thead>
                        <tr className="border-b border-system-blue/30 text-system-blue/50">
                          <th className="py-4 px-2">Order ID</th>
                          <th className="py-4 px-2">Product</th>
                          <th className="py-4 px-2">Price</th>
                          <th className="py-4 px-2 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-system-blue/10">
                        {orders.filter(o => o.status === 'approved').slice(-5).map((order) => (
                          <tr key={order.id}>
                            <td className="py-4 px-2 font-mono text-[10px]">{order.id}</td>
                            <td className="py-4 px-2">{order.productName}</td>
                            <td className="py-4 px-2">{order.price}</td>
                            <td className="py-4 px-2 text-right text-green-400 flex items-center justify-end gap-1">
                              <CheckCircle size={12} /> COMPLETED
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </StatusWindow>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
