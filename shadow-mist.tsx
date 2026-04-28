"use client"

import React, { useRef, useMemo } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

const generateParticles = (count: number) => {
  const temp = []
  for (let i = 0; i < count; i++) {
    const t = Math.random() * 100
    const factor = 20 + Math.random() * 100
    const speed = 0.01 + Math.random() / 200
    const xFactor = -50 + Math.random() * 100
    const yFactor = -50 + Math.random() * 100
    const zFactor = -50 + Math.random() * 100
    temp.push({ t, factor, speed, xFactor, yFactor, zFactor, mx: 0, my: 0 })
  }
  return temp
}

export const ShadowMist = ({ count = 500 }) => {
  const meshRef = useRef<THREE.InstancedMesh>(null!)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const particles = useMemo(() => generateParticles(count), [count])

  useFrame(() => {
    if (!meshRef.current) return
    
    particles.forEach((particle, i) => {
      const { factor, speed, xFactor, yFactor, zFactor } = particle
      particle.t += speed / 2
      const t = particle.t
      const a = Math.cos(t) + Math.sin(t * 1) / 10
      const b = Math.sin(t) + Math.cos(t * 2) / 10
      const s = Math.cos(t)
      
      dummy.position.set(
        (particle.mx / 10) * a + xFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 1) * factor) / 10,
        (particle.my / 10) * b + yFactor + Math.sin((t / 10) * factor) + (Math.cos(t * 2) * factor) / 10,
        (particle.my / 10) * b + zFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 3) * factor) / 10
      )
      
      dummy.scale.set(s, s, s)
      dummy.rotation.set(s * 5, s * 5, s * 5)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    })
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.2, 8, 8]} />
      <meshPhongMaterial color="#00f2ff" transparent opacity={0.3} />
    </instancedMesh>
  )
}
