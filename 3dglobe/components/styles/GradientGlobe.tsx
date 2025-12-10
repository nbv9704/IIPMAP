"use client"

import { Sphere } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'

export default function GradientGlobe() {
  const materialRef = useRef<THREE.ShaderMaterial>(null)

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.time.value = state.clock.elapsedTime
    }
  })

  return (
    <>
      {/* Gradient animated globe */}
      <Sphere args={[1.5, 64, 64]}>
        <shaderMaterial
          ref={materialRef}
          uniforms={{
            time: { value: 0 },
            color1: { value: new THREE.Color('#0051CB') },
            color2: { value: new THREE.Color('#00C9FF') },
            color3: { value: new THREE.Color('#92FE9D') },
          }}
          vertexShader={`
            varying vec2 vUv;
            varying vec3 vPosition;
            void main() {
              vUv = uv;
              vPosition = position;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `}
          fragmentShader={`
            uniform float time;
            uniform vec3 color1;
            uniform vec3 color2;
            uniform vec3 color3;
            varying vec2 vUv;
            varying vec3 vPosition;
            
            void main() {
              float pattern = sin(vUv.x * 10.0 + time) * cos(vUv.y * 10.0 + time * 0.5);
              vec3 color = mix(color1, color2, vUv.y);
              color = mix(color, color3, pattern * 0.3 + 0.5);
              gl_FragColor = vec4(color, 1.0);
            }
          `}
        />
      </Sphere>
    </>
  )
}
