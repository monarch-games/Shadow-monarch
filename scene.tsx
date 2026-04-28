"use client"

import { Canvas } from "@react-three/fiber"
import { ShadowMist } from "./shadow-mist"

export const Scene = () => {
  return (
    <div className="fixed inset-0 -z-5 pointer-events-none overflow-hidden">
      <Canvas camera={{ position: [0, 0, 20], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00f2ff" />
        <ShadowMist count={1000} />
      </Canvas>
    </div>
  )
}
