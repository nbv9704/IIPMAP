"use client"

import { Sphere } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import React from 'react'

export default function HolographicGlobe() {
  const materialRef = useRef<THREE.ShaderMaterial>(null)

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.time.value = state.clock.elapsedTime
    }
  })

  return (
    <>
      {/* Holographic glass globe */}
      <Sphere args={[1.5, 128, 128]}>
        <shaderMaterial
          ref={materialRef}
          transparent
          side={THREE.DoubleSide}
          uniforms={{
            time: { value: 0 },
          }}
          vertexShader={`
            varying vec2 vUv;
            varying vec3 vNormal;
            varying vec3 vPosition;
            varying vec3 vWorldPosition;
            
            void main() {
              vUv = uv;
              vNormal = normalize(normalMatrix * normal);
              vPosition = position;
              vec4 worldPos = modelMatrix * vec4(position, 1.0);
              vWorldPosition = worldPos.xyz;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `}
          fragmentShader={`
            uniform float time;
            varying vec2 vUv;
            varying vec3 vNormal;
            varying vec3 vPosition;
            varying vec3 vWorldPosition;
            
            vec3 hsv2rgb(vec3 c) {
              vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
              vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
              return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
            }
            
            void main() {
              // Smooth radial gradient
              float angle = atan(vWorldPosition.y, vWorldPosition.x);
              float normalizedAngle = (angle + 3.14159) / 6.28318;
              
              // Slow rotation
              float hue = normalizedAngle + time * 0.05;
              hue = fract(hue);
              
              // Vibrant rainbow colors
              vec3 color = hsv2rgb(vec3(hue, 0.85, 1.0));
              
              // Add bright highlights
              float fresnel = pow(1.0 - abs(dot(normalize(vNormal), vec3(0.0, 0.0, 1.0))), 1.5);
              color = mix(color, vec3(1.0), fresnel * 0.4);
              
              // Glass transparency - more transparent overall
              float alpha = 0.75 + fresnel * 0.2;
              
              gl_FragColor = vec4(color, alpha);
            }
          `}
        />
      </Sphere>

      {/* Bright inner glow */}
      <Sphere args={[1.47, 64, 64]}>
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={0.25}
        />
      </Sphere>

      {/* Soft outer glow */}
      <Sphere args={[1.65, 64, 64]}>
        <meshBasicMaterial
          color="#ff88ff"
          transparent
          opacity={0.15}
          side={THREE.BackSide}
        />
      </Sphere>

      {/* Particle ring effect */}
      <ParticleRing />
    </>
  )
}

// Particle ring component
function ParticleRing() {
  const particlesRef = useRef<THREE.Points>(null)

  const particles = React.useMemo(() => {
    const count = 800
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const radius = 1.8 + Math.random() * 0.3
      const theta = Math.random() * Math.PI * 2
      const phi = (Math.random() - 0.5) * 0.4

      positions[i3] = radius * Math.cos(theta) * Math.cos(phi)
      positions[i3 + 1] = radius * Math.sin(theta) * Math.cos(phi)
      positions[i3 + 2] = radius * Math.sin(phi)

      // Orange/yellow particles
      const color = new THREE.Color()
      color.setHSL(0.1 + Math.random() * 0.1, 0.9, 0.6)
      colors[i3] = color.r
      colors[i3 + 1] = color.g
      colors[i3 + 2] = color.b
    }

    return { positions, colors }
  }, [])

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.z += 0.0003
    }
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.positions.length / 3}
          array={particles.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={particles.colors.length / 3}
          array={particles.colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.015}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
