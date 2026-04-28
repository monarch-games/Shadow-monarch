"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { StatusWindow } from "@/components/ui/status-window"
import { LevelUpButton } from "@/components/ui/level-up-button"
import { products, Product } from "@/data/products"
import { useStore } from "@/store/useStore"
import { ShoppingCart, TrendingUp, ShieldCheck } from "lucide-react"

export default function Home() {
  const { exp, level, totalBuys, addOrder } = useStore()
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const handleOrder = (pkg: { name: string, price: string }) => {
    if (!selectedProduct) return
    
    addOrder({
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      packageName: pkg.name,
      price: pkg.price
    })
    
    alert("Order submitted to System! Admin will approve it shortly.")
    setSelectedProduct(null)
  }

  return (
    <main className="min-h-screen p-8 pt-24 max-w-7xl mx-auto relative z-10">
      {/* Player Stats Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <StatusWindow title="Player Status" className="md:col-span-2">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative">
              <div className="w-24 h-24 bg-system-blue/20 border-2 border-system-blue flex items-center justify-center rounded-sm rotate-45">
                <div className="-rotate-45 text-3xl font-bold text-system-blue">{level}</div>
              </div>
              <div className="absolute -bottom-2 -right-2 bg-system-blue text-shadow-black text-[10px] font-bold px-2 py-0.5">LVL</div>
            </div>
            <div className="flex-1 w-full space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-system-blue font-bold tracking-widest uppercase">Experience Points</span>
                  <span className="text-system-blue">{exp} / {level * 500}</span>
                </div>
                <div className="h-2 w-full bg-system-blue/10 border border-system-blue/30 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(exp / (level * 500)) * 100}%` }}
                    className="h-full bg-system-blue shadow-[0_0_10px_rgba(0,242,255,0.8)]"
                  />
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <ShoppingCart size={14} className="text-system-blue" />
                  <span className="text-[10px] uppercase tracking-tighter">Total Buys: {totalBuys}</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp size={14} className="text-system-blue" />
                  <span className="text-[10px] uppercase tracking-tighter">Next Bonus: {20 - (totalBuys % 20)} left</span>
                </div>
              </div>
            </div>
          </div>
        </StatusWindow>

        <StatusWindow title="System Info">
          <ul className="text-[10px] space-y-2 uppercase tracking-widest">
            <li className="flex items-center gap-2 text-system-blue">
              <ShieldCheck size={14} />
              Verified Merchant
            </li>
            <li className="opacity-70">New Daily Quests Available</li>
            <li className="opacity-70">Shadow Mist Active</li>
            <li className="text-system-blue animate-pulse">Event: Free 500 Currency Every 20 Buys!</li>
          </ul>
        </StatusWindow>
      </div>

      {/* Main Catalog */}
      <div className="space-y-12">
        <section>
          <h2 className="text-2xl font-bold text-system-blue system-glow-text mb-8 uppercase tracking-[0.3em] flex items-center gap-4">
            <span className="h-px flex-1 bg-system-blue/30" />
            Gaming Currencies
            <span className="h-px flex-1 bg-system-blue/30" />
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.filter(p => p.category === 'game').map((product) => (
              <motion.div
                key={product.id}
                whileHover={{ scale: 1.02 }}
                className="cursor-pointer"
                onClick={() => setSelectedProduct(product)}
              >
                <StatusWindow className="h-full hover:bg-system-blue/5 transition-colors">
                  <div className="aspect-square bg-shadow-navy/50 mb-4 flex items-center justify-center overflow-hidden relative">
                    <Image src={product.image} alt={product.name} fill className="object-contain p-4 filter brightness-110" />
                  </div>
                  <h3 className="text-center font-bold text-sm tracking-widest uppercase mb-4">{product.name}</h3>
                  <LevelUpButton className="w-full text-[10px]">View Packages</LevelUpButton>
                </StatusWindow>
              </motion.div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-system-blue system-glow-text mb-8 uppercase tracking-[0.3em] flex items-center gap-4">
            <span className="h-px flex-1 bg-system-blue/30" />
            App Subscriptions
            <span className="h-px flex-1 bg-system-blue/30" />
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.filter(p => p.category === 'app').map((product) => (
              <motion.div
                key={product.id}
                whileHover={{ scale: 1.02 }}
                className="cursor-pointer"
                onClick={() => setSelectedProduct(product)}
              >
                <StatusWindow className="h-full hover:bg-system-blue/5 transition-colors">
                  <div className="aspect-video bg-shadow-navy/50 mb-4 flex items-center justify-center overflow-hidden relative">
                    <Image src={product.image} alt={product.name} fill className="object-contain p-8" />
                  </div>
                  <h3 className="text-center font-bold text-sm tracking-widest uppercase mb-4">{product.name}</h3>
                  <LevelUpButton className="w-full text-[10px]">View Options</LevelUpButton>
                </StatusWindow>
              </motion.div>
            ))}
          </div>
        </section>
      </div>

      {/* Package Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-shadow-black/90 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-2xl"
          >
            <StatusWindow title={`${selectedProduct.name} - Select Package`}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedProduct.packages.map((pkg, idx) => (
                  <div key={idx} className="p-4 bg-system-blue/5 border border-system-blue/20 flex flex-col gap-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold uppercase">{pkg.name}</span>
                      <span className="text-system-blue font-mono">{pkg.price}</span>
                    </div>
                    <LevelUpButton onClick={() => handleOrder(pkg)}>Order Now</LevelUpButton>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex justify-end">
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="text-[10px] uppercase text-system-blue/50 hover:text-system-blue"
                >
                  Close Window
                </button>
              </div>
            </StatusWindow>
          </motion.div>
        </div>
      )}
    </main>
  )
}
