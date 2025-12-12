"use client"

import { WHY_CHOOSE_DATA } from "@/constants"
import Image from "next/image"

const WhyChooseSection = () => {
  return (
    <section className="about-why-section">
      <div className="why-content">
        <h2 className="section-title">Tại sao nên chọn IIP</h2>
        
        <div className="why-grid">
          {WHY_CHOOSE_DATA.map((item) => (
            <div key={item.id} className={`why-circle circle-${item.id}`}>
              <div className="flip-card-inner">
                {/* Front - Image */}
                <div className="flip-card-front">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                  <div className="front-overlay">
                    <h3>{item.title}</h3>
                  </div>
                </div>
                
                {/* Back - Text */}
                <div className="flip-card-back">
                  <div className="back-content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseSection
