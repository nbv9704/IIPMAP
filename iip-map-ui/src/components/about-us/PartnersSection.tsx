"use client"

import Image from "next/image"
import { PARTNERS_DATA } from "@/constants"

const PartnersSection = () => {
  // Duplicate partners x3 để tạo hiệu ứng vô hạn mượt mà
  const duplicatedPartners = [...PARTNERS_DATA, ...PARTNERS_DATA, ...PARTNERS_DATA]
  
  return (
    <section className="about-partners-section">
      <div className="partners-content">
        <h2 className="section-title">Đối tác</h2>
        <div className="partners-slider">
          <div className="partners-track">
            {duplicatedPartners.map((partner, index) => {
              const logoSrc = partner.logo?.startsWith("/")
                ? partner.logo
                : `/company/${partner.logo}`
              
              const partnerClass = partner.name.toLowerCase().replace(/\s+/g, '-')
              
              return (
                <div key={`${partner.name}-${index}`} className={`partner-item partner-${partnerClass}`}>
                  {partner.logo ? (
                    <Image
                      src={logoSrc}
                      alt={partner.name}
                      width={200}
                      height={100}
                      className="partner-logo"
                    />
                  ) : (
                    <div className="partner-placeholder">{partner.name}</div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default PartnersSection
