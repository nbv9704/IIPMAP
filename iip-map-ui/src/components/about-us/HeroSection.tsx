// ============================================
// IMPORTS
// ============================================
"use client"

import { STATS_DATA } from "@/constants"

// ============================================
// COMPONENT: HeroSection
// ============================================
function HeroSection() {
  // ========== Render ==========
  return (
    <section className="about-hero-section">
      <div className="about-hero-overlay"></div>
      <div className="about-hero-content">
        <h1>
          <span className="hero-title-line1">XÚC TIẾN ĐẦU TƯ</span>
          <span className="hero-title-line2">BẤT ĐỘNG SẢN CÔNG NGHIỆP</span>
          <span className="hero-title-line3">CÔNG NGHỆ 4.0</span>
        </h1>
      </div>
      
      <div className="about-stats">
        {STATS_DATA.map((stat, index) => (
          <div key={index} className="about-stat-item">
            <div className="stat-divider"></div>
            <span className="stat-label">{stat.label}</span>
            <h3 className="stat-number">{stat.number}</h3>
          </div>
        ))}
      </div>
    </section>
  )
}

export default HeroSection
