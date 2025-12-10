"use client"

import { Sphere } from '@react-three/drei'

export default function WireframeGlobe() {
  return (
    <>
      {/* Solid base */}
      <Sphere args={[1.5, 32, 32]}>
        <meshStandardMaterial
          color="#0051CB"
          metalness={0.8}
          roughness={0.2}
          opacity={0.7}
          transparent
        />
      </Sphere>

      {/* Wireframe overlay */}
      <Sphere args={[1.51, 32, 32]}>
        <meshBasicMaterial
          color="#00C9FF"
          wireframe
          opacity={0.6}
          transparent
        />
      </Sphere>

      {/* Grid lines */}
      <Sphere args={[1.52, 64, 32]}>
        <meshBasicMaterial
          color="#92FE9D"
          wireframe
          opacity={0.3}
          transparent
        />
      </Sphere>
    </>
  )
}
