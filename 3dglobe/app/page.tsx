"use client"

import dynamic from 'next/dynamic'
import { useState } from 'react'

const GlobeWithEye = dynamic(() => import('@/components/GlobeWithEye'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-cyan-500">
      <div className="text-white text-2xl">Loading 3D Globe...</div>
    </div>
  )
})

export default function Home() {
  const [style, setStyle] = useState<'lowpoly' | 'toon' | 'flat' | 'wireframe' | 'gradient' | 'flattexture' | 'holographic'>('holographic')

  return (
    <main className={`min-h-screen ${style === 'holographic' ? 'bg-black' : 'bg-gradient-to-br from-blue-900 via-blue-700 to-cyan-500'}`}>
      <div className="absolute top-8 left-8 z-10 text-white">
        <h1 className="text-4xl font-bold mb-2">IIP Globe Eye</h1>
        <p className="text-lg opacity-90">Always watching over your industrial future</p>
      </div>

      {/* Style Switcher */}
      <div className="absolute top-8 right-8 z-10 bg-white/10 backdrop-blur-md rounded-lg p-4">
        <p className="text-white text-sm font-semibold mb-3">Globe Style:</p>
        <div className="flex flex-col gap-2">
          <button
            onClick={() => setStyle('lowpoly')}
            className={`px-4 py-2 rounded text-sm transition ${
              style === 'lowpoly'
                ? 'bg-white text-blue-900 font-bold'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            Low Poly
          </button>
          <button
            onClick={() => setStyle('toon')}
            className={`px-4 py-2 rounded text-sm transition ${
              style === 'toon'
                ? 'bg-white text-blue-900 font-bold'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            Toon/Cartoon
          </button>
          <button
            onClick={() => setStyle('flat')}
            className={`px-4 py-2 rounded text-sm transition ${
              style === 'flat'
                ? 'bg-white text-blue-900 font-bold'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            Flat Design
          </button>
          <button
            onClick={() => setStyle('wireframe')}
            className={`px-4 py-2 rounded text-sm transition ${
              style === 'wireframe'
                ? 'bg-white text-blue-900 font-bold'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            Wireframe
          </button>
          <button
            onClick={() => setStyle('gradient')}
            className={`px-4 py-2 rounded text-sm transition ${
              style === 'gradient'
                ? 'bg-white text-blue-900 font-bold'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            Gradient
          </button>
          <button
            onClick={() => setStyle('flattexture')}
            className={`px-4 py-2 rounded text-sm transition ${
              style === 'flattexture'
                ? 'bg-white text-blue-900 font-bold'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            Flat Texture
          </button>
          <button
            onClick={() => setStyle('holographic')}
            className={`px-4 py-2 rounded text-sm transition ${
              style === 'holographic'
                ? 'bg-white text-blue-900 font-bold'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            Holographic 🌈⭐
          </button>
        </div>
      </div>

      <GlobeWithEye style={style} />
    </main>
  )
}
