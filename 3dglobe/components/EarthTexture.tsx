"use client"

import { useRef, useState, useEffect, useMemo } from 'react'
import { useFrame, useLoader } from '@react-three/fiber'
import { Sphere, Circle } from '@react-three/drei'
import * as THREE from 'three'

export default function Globe() {
  const globeRef = useRef<THREE.Mesh>(null)
  const eyeGroupRef = useRef<THREE.Group>(null)
  const eyeWhiteRef = useRef<THREE.Group>(null)
  const pupilRef = useRef<THREE.Mesh>(null)
  const irisRef = useRef<THREE.Mesh>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [blinkState, setBlinkState] = useState(1)
  const [pupilSize, setPupilSize] = useState(0.16)

  // Load Earth textures
  const [colorMap, normalMap, specularMap] = useLoader(THREE.TextureLoader, [
    'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_atmos_2048.jpg',
    'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_normal_2048.jpg',
    'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_specular_2048.jpg',
  ])

  // Track mouse position
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Random blink with realistic animation
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlinkState(0)
      setTimeout(() => setBlinkState(0.5), 80)
      setTimeout(() => setBlinkState(1), 150)
    }, 3000 + Math.random() * 3000)
    return () => clearInterval(blinkInterval)
  }, [])

  // Animate
  useFrame((state) => {
    const time = state.clock.getElapsedTime()

    // Pupil follows mouse
    if (pupilRef.current) {
      const targetX = mousePos.x * 0.12
      const targetY = mousePos.y * 0.12
      pupilRef.current.position.x +=
        (targetX - pupilRef.current.position.x) * 0.1
      pupilRef.current.position.y +=
        (targetY - pupilRef.current.position.y) * 0.1
    }

    // Iris subtle movement
    if (irisRef.current) {
      const targetX = mousePos.x * 0.05
      const targetY = mousePos.y * 0.05
      irisRef.current.position.x +=
        (targetX - irisRef.current.position.x) * 0.08
      irisRef.current.position.y +=
        (targetY - irisRef.current.position.y) * 0.08
    }

    // Globe rotation
    if (globeRef.current) {
      globeRef.current.rotation.y += 0.002
      globeRef.current.rotation.x = Math.sin(time * 0.3) * 0.05
    }

    // Eye group subtle breathing
    if (eyeGroupRef.current) {
      const breathe = Math.sin(time * 2) * 0.015 + 1
      eyeGroupRef.current.scale.x = breathe
      eyeGroupRef.current.scale.z = breathe
    }

    // Eye white blink animation
    if (eyeWhiteRef.current) {
      eyeWhiteRef.current.scale.y = blinkState
    }

    // Pupil dilation based on mouse distance from center
    const distanceFromCenter = Math.sqrt(
      mousePos.x * mousePos.x + mousePos.y * mousePos.y
    )
    const targetPupilSize = 0.16 - distanceFromCenter * 0.03
    setPupilSize((prev) => prev + (targetPupilSize - prev) * 0.1)
  })

  return (
    <group>
      {/* Main Globe with realistic Earth texture */}
      <Sphere ref={globeRef} args={[2, 128, 128]}>
        <meshStandardMaterial
          map={colorMap}
          normalMap={normalMap}
          roughnessMap={specularMap}
          metalness={0.1}
          roughness={0.7}
          emissive="#ffffff"
          emissiveIntensity={0.3}
          emissiveMap={colorMap}
        />
      </Sphere>

      {/* Inner glow layer */}
      <Sphere args={[1.98, 64, 64]}>
        <meshBasicMaterial color="#0066ff" transparent opacity={0.1} />
      </Sphere>

      {/* Eye Socket (depth) */}
      <group position={[0, 0, 2.01]}>
        <Circle args={[0.58, 32]}>
          <meshStandardMaterial color="#001133" />
        </Circle>
      </group>

      {/* Eye Group */}
      <group ref={eyeGroupRef} position={[0, 0, 2.02]}>
        <group ref={eyeWhiteRef}>
          {/* Eye White with subtle texture */}
          <Circle args={[0.55, 32]}>
            <meshStandardMaterial color="#f5f5f5" roughness={0.8} />
          </Circle>

          {/* Iris outer ring */}
          <Circle args={[0.35, 32]} position={[0, 0, 0.01]}>
            <meshStandardMaterial color="#2a5a8f" />
          </Circle>

          {/* Iris main */}
          <Circle ref={irisRef} args={[0.32, 32]} position={[0, 0, 0.02]}>
            <meshStandardMaterial
              color="#3d7ac7"
              metalness={0.3}
              roughness={0.5}
            />
          </Circle>

          {/* Iris inner detail */}
          <Circle args={[0.28, 32]} position={[0, 0, 0.03]}>
            <meshStandardMaterial
              color="#4a90e2"
              transparent
              opacity={0.8}
            />
          </Circle>

          {/* Pupil with dynamic size */}
          <Circle ref={pupilRef} args={[pupilSize, 32]} position={[0, 0, 0.04]}>
            <meshStandardMaterial
              color="#000000"
              metalness={0.8}
              roughness={0.2}
            />
          </Circle>

          {/* Main highlight */}
          <Circle args={[0.1, 32]} position={[-0.08, 0.08, 0.05]}>
            <meshBasicMaterial color="white" opacity={0.9} transparent />
          </Circle>

          {/* Secondary highlight */}
          <Circle args={[0.05, 32]} position={[0.1, -0.05, 0.05]}>
            <meshBasicMaterial color="white" opacity={0.5} transparent />
          </Circle>
        </group>
      </group>

      {/* Outer atmosphere glow */}
      <Sphere args={[2.15, 64, 64]}>
        <meshBasicMaterial
          color="#4A90E2"
          transparent
          opacity={0.15}
          side={THREE.BackSide}
        />
      </Sphere>

      {/* Far glow */}
      <Sphere args={[2.3, 64, 64]}>
        <meshBasicMaterial
          color="#66b3ff"
          transparent
          opacity={0.08}
          side={THREE.BackSide}
        />
      </Sphere>
    </group>
  )
}
