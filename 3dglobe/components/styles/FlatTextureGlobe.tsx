"use client"

import { Sphere } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'

export default function FlatTextureGlobe() {
  const materialRef = useRef<THREE.ShaderMaterial>(null)

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.time.value = state.clock.elapsedTime
    }
  })

  return (
    <>
      {/* Globe with flat painted continents */}
      <Sphere args={[1.5, 64, 64]}>
        <shaderMaterial
          ref={materialRef}
          uniforms={{
            time: { value: 0 },
            oceanColor: { value: new THREE.Color('#4FC3F7') },
            landColor: { value: new THREE.Color('#9CCC65') },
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
            uniform vec3 oceanColor;
            uniform vec3 landColor;
            varying vec2 vUv;
            varying vec3 vPosition;
            
            // Simple noise for continent shapes
            float random(vec2 st) {
              return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
            }
            
            float noise(vec2 st) {
              vec2 i = floor(st);
              vec2 f = fract(st);
              float a = random(i);
              float b = random(i + vec2(1.0, 0.0));
              float c = random(i + vec2(0.0, 1.0));
              float d = random(i + vec2(1.0, 1.0));
              vec2 u = f * f * (3.0 - 2.0 * f);
              return mix(a, b, u.x) + (c - a)* u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
            }
            
            void main() {
              // Create continent pattern
              vec2 uv = vUv * 3.0;
              float pattern = noise(uv);
              pattern += noise(uv * 2.0) * 0.5;
              pattern += noise(uv * 4.0) * 0.25;
              pattern /= 1.75;
              
              // Threshold for land vs ocean
              float landMask = step(0.52, pattern);
              
              // Mix colors
              vec3 color = mix(oceanColor, landColor, landMask);
              
              gl_FragColor = vec4(color, 1.0);
            }
          `}
        />
      </Sphere>

      {/* Subtle inner glow */}
      <Sphere args={[1.48, 32, 32]}>
        <meshBasicMaterial color="#29B6F6" transparent opacity={0.1} />
      </Sphere>
    </>
  )
}
