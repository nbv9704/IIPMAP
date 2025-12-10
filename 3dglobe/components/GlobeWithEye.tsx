"use client"

import { Canvas } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import Globe from './SimpleGlobe'
import { Suspense } from 'react'

function Loader() {
  return (
    <mesh>
      <sphereGeometry args={[1, 32, 32]} />
      <meshBasicMaterial color="#0051CB" wireframe />
    </mesh>
  )
}

type GlobeStyle = 'lowpoly' | 'toon' | 'flat' | 'wireframe' | 'gradient' | 'flattexture' | 'holographic'

interface GlobeWithEyeProps {
  style?: GlobeStyle
}

export default function GlobeWithEye({ style = 'lowpoly' }: GlobeWithEyeProps) {
  return (
    <div className="w-full h-screen">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 50 }}
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: "high-performance"
        }}
      >
        {/* Simple lighting */}
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} />
        <pointLight position={[0, 0, 5]} intensity={0.8} color="#ffffff" />

        {/* Stars background */}
        <Stars 
          radius={100} 
          depth={50} 
          count={5000} 
          factor={4} 
          saturation={0} 
          fade 
          speed={1}
        />
        
        <Suspense fallback={<Loader />}>
          <Globe style={style} />
        </Suspense>
      </Canvas>
    </div>
  )
}
