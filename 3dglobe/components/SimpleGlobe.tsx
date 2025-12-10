"use client"

import { useRef, useState, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sphere, Circle } from '@react-three/drei'
import * as THREE from 'three'
import LowPolyGlobe from './styles/LowPolyGlobe'
import ToonGlobe from './styles/ToonGlobe'
import FlatDesignGlobe from './styles/FlatDesignGlobe'
import WireframeGlobe from './styles/WireframeGlobe'
import GradientGlobe from './styles/GradientGlobe'
import FlatTextureGlobe from './styles/FlatTextureGlobe'
import HolographicGlobe from './styles/HolographicGlobe'

type GlobeStyle = 'lowpoly' | 'toon' | 'flat' | 'wireframe' | 'gradient' | 'flattexture' | 'holographic'

interface SimpleGlobeProps {
  style?: GlobeStyle
}

export default function SimpleGlobe({ style = 'lowpoly' }: SimpleGlobeProps) {
  const globeRef = useRef<THREE.Group>(null)
  const eyeGroupRef = useRef<THREE.Group>(null)
  const pupilRef = useRef<THREE.Mesh>(null)
  const irisRef = useRef<THREE.Mesh>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [blinkState, setBlinkState] = useState(1)
  const [pupilSize, setPupilSize] = useState(0.16)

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

  // Blink disabled
  // useEffect(() => {
  //   const blinkInterval = setInterval(() => {
  //     setBlinkState(0.1)
  //     setTimeout(() => setBlinkState(1), 150)
  //   }, 3000 + Math.random() * 3000)
  //   return () => clearInterval(blinkInterval)
  // }, [])

  // Animate
  useFrame((state) => {
    const time = state.clock.getElapsedTime()

    // Globe rotates to "look at" cursor
    if (globeRef.current) {
      // Target rotation based on mouse position
      const targetRotationY = mousePos.x * 0.5  // Horizontal rotation
      const targetRotationX = -mousePos.y * 0.5 // Vertical rotation (inverted)
      
      // Smooth lerp to target rotation
      globeRef.current.rotation.y += (targetRotationY - globeRef.current.rotation.y) * 0.05
      globeRef.current.rotation.x += (targetRotationX - globeRef.current.rotation.x) * 0.05
      
      // Subtle pulse
      const pulse = Math.sin(time * 1.5) * 0.02 + 1
      globeRef.current.scale.setScalar(pulse)
    }

    // Pupil follows mouse within eye (subtle movement)
    if (pupilRef.current) {
      const maxMove = 0.1
      const targetX = THREE.MathUtils.clamp(mousePos.x * 0.15, -maxMove, maxMove)
      const targetY = THREE.MathUtils.clamp(mousePos.y * 0.15, -maxMove, maxMove)
      pupilRef.current.position.x += (targetX - pupilRef.current.position.x) * 0.1
      pupilRef.current.position.y += (targetY - pupilRef.current.position.y) * 0.1
    }

    // Iris follows slightly
    if (irisRef.current) {
      const targetX = mousePos.x * 0.05
      const targetY = mousePos.y * 0.05
      irisRef.current.position.x += (targetX - irisRef.current.position.x) * 0.08
      irisRef.current.position.y += (targetY - irisRef.current.position.y) * 0.08
    }

    // Eye breathing
    if (eyeGroupRef.current) {
      const breathe = Math.sin(time * 2) * 0.01 + 1
      eyeGroupRef.current.scale.setScalar(breathe * blinkState)
    }

    // Pupil dilation
    const distanceFromCenter = Math.sqrt(mousePos.x * mousePos.x + mousePos.y * mousePos.y)
    const targetPupilSize = 0.16 - distanceFromCenter * 0.04
    setPupilSize((prev) => prev + (THREE.MathUtils.clamp(targetPupilSize, 0.12, 0.18) - prev) * 0.1)
  })

  return (
    <group>
      {/* Globe group that rotates */}
      <group ref={globeRef}>
        {/* Render different styles based on prop */}
        {style === 'lowpoly' && <LowPolyGlobe />}
        {style === 'toon' && <ToonGlobe />}
        {style === 'flat' && <FlatDesignGlobe />}
        {style === 'wireframe' && <WireframeGlobe />}
        {style === 'gradient' && <GradientGlobe />}
        {style === 'flattexture' && <FlatTextureGlobe />}
        {style === 'holographic' && <HolographicGlobe />}

        {/* Eye socket shadow - only for non-holographic styles */}
        {style !== 'holographic' && (
          <Circle args={[0.5, 32]} position={[0, 0, 1.51]}>
            <meshBasicMaterial color="#001133" />
          </Circle>
        )}

        {/* Eye Group - Cute 2 eyes style */}
        <group ref={eyeGroupRef} position={[0, 0, 1.52]}>
          {/* Left Eye - rounded rectangle */}
          <mesh position={[-0.15, 0.1, 0]}>
            <boxGeometry args={[0.13, 0.28, 0.05]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>

          {/* Right Eye - rounded rectangle */}
          <mesh position={[0.15, 0.1, 0]}>
            <boxGeometry args={[0.13, 0.28, 0.05]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>
      </group>

      {/* Atmosphere glow - outside rotating group */}
      <Sphere args={[1.6, 32, 32]}>
        <meshBasicMaterial
          color="#4A90E2"
          transparent
          opacity={0.2}
          side={THREE.BackSide}
        />
      </Sphere>

      {/* Outer glow */}
      <Sphere args={[1.75, 32, 32]}>
        <meshBasicMaterial
          color="#66b3ff"
          transparent
          opacity={0.1}
          side={THREE.BackSide}
        />
      </Sphere>
    </group>
  )
}
