"use client"

import { Sphere } from '@react-three/drei'
import * as THREE from 'three'

export default function ToonGlobe() {
  return (
    <>
      {/* Toon/Cel-Shaded Earth */}
      <Sphere args={[1.5, 64, 64]}>
        <meshToonMaterial
          color="#2196F3"
          gradientMap={null}
        />
      </Sphere>

      {/* Continents - Toon style */}
      <mesh position={[-0.3, 0.6, 1.4]} rotation={[0.2, 0, 0.1]}>
        <sphereGeometry args={[0.35, 16, 16]} />
        <meshToonMaterial color="#4CAF50" />
      </mesh>

      <mesh position={[-0.4, -0.2, 1.4]} rotation={[0, 0, 0.2]}>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshToonMaterial color="#66BB6A" />
      </mesh>

      <mesh position={[0.2, 0.8, 1.3]} rotation={[0.3, 0, 0]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshToonMaterial color="#4CAF50" />
      </mesh>

      <mesh position={[0.3, 0.2, 1.45]} rotation={[0, 0, 0]}>
        <sphereGeometry args={[0.35, 16, 16]} />
        <meshToonMaterial color="#66BB6A" />
      </mesh>

      <mesh position={[0.8, 0.5, 1.1]} rotation={[0.2, -0.3, 0]}>
        <sphereGeometry args={[0.45, 16, 16]} />
        <meshToonMaterial color="#4CAF50" />
      </mesh>

      <mesh position={[0.7, -0.5, 1.2]} rotation={[0, -0.2, 0]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshToonMaterial color="#66BB6A" />
      </mesh>

      {/* Outline effect */}
      <Sphere args={[1.52, 64, 64]}>
        <meshBasicMaterial
          color="#000000"
          side={THREE.BackSide}
        />
      </Sphere>
    </>
  )
}
