"use client"

import { Sphere } from '@react-three/drei'

export default function LowPolyGlobe() {
  return (
    <>
      {/* Low Poly Earth - Ocean base */}
      <Sphere args={[1.5, 32, 32]}>
        <meshStandardMaterial
          color="#1e5a8e"
          metalness={0.2}
          roughness={0.6}
          flatShading
        />
      </Sphere>

      {/* Continents - Low poly style */}
      {/* North America */}
      <mesh position={[-0.3, 0.6, 1.4]} rotation={[0.2, 0, 0.1]}>
        <sphereGeometry args={[0.35, 8, 8]} />
        <meshStandardMaterial color="#2d8659" flatShading />
      </mesh>

      {/* South America */}
      <mesh position={[-0.4, -0.2, 1.4]} rotation={[0, 0, 0.2]}>
        <sphereGeometry args={[0.25, 8, 8]} />
        <meshStandardMaterial color="#3a9b6f" flatShading />
      </mesh>

      {/* Europe */}
      <mesh position={[0.2, 0.8, 1.3]} rotation={[0.3, 0, 0]}>
        <sphereGeometry args={[0.2, 8, 8]} />
        <meshStandardMaterial color="#2d8659" flatShading />
      </mesh>

      {/* Africa */}
      <mesh position={[0.3, 0.2, 1.45]} rotation={[0, 0, 0]}>
        <sphereGeometry args={[0.35, 8, 8]} />
        <meshStandardMaterial color="#3a9b6f" flatShading />
      </mesh>

      {/* Asia */}
      <mesh position={[0.8, 0.5, 1.1]} rotation={[0.2, -0.3, 0]}>
        <sphereGeometry args={[0.45, 8, 8]} />
        <meshStandardMaterial color="#2d8659" flatShading />
      </mesh>

      {/* Australia */}
      <mesh position={[0.7, -0.5, 1.2]} rotation={[0, -0.2, 0]}>
        <sphereGeometry args={[0.2, 8, 8]} />
        <meshStandardMaterial color="#3a9b6f" flatShading />
      </mesh>

      {/* Subtle inner glow */}
      <Sphere args={[1.48, 32, 32]}>
        <meshBasicMaterial color="#0066ff" transparent opacity={0.15} />
      </Sphere>
    </>
  )
}
