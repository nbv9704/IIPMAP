"use client"

import { Sphere, Circle } from '@react-three/drei'

export default function FlatDesignGlobe() {
  return (
    <>
      {/* Flat ocean */}
      <Sphere args={[1.5, 64, 64]}>
        <meshBasicMaterial color="#3498db" />
      </Sphere>

      {/* Flat continents - simplified shapes */}
      {/* North America */}
      <Circle args={[0.3, 32]} position={[-0.3, 0.6, 1.51]}>
        <meshBasicMaterial color="#27ae60" />
      </Circle>

      {/* South America */}
      <Circle args={[0.2, 32]} position={[-0.4, -0.2, 1.51]}>
        <meshBasicMaterial color="#2ecc71" />
      </Circle>

      {/* Europe */}
      <Circle args={[0.15, 32]} position={[0.2, 0.8, 1.51]}>
        <meshBasicMaterial color="#27ae60" />
      </Circle>

      {/* Africa */}
      <Circle args={[0.3, 32]} position={[0.3, 0.2, 1.51]}>
        <meshBasicMaterial color="#2ecc71" />
      </Circle>

      {/* Asia */}
      <Circle args={[0.4, 32]} position={[0.8, 0.5, 1.51]}>
        <meshBasicMaterial color="#27ae60" />
      </Circle>

      {/* Australia */}
      <Circle args={[0.15, 32]} position={[0.7, -0.5, 1.51]}>
        <meshBasicMaterial color="#2ecc71" />
      </Circle>
    </>
  )
}
