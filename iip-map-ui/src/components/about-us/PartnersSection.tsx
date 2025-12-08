"use client"

import Image from "next/image"
import { PARTNERS_DATA } from "@/constants"

const PartnersSection = () => {
  return (
    <section className="about-partners-section">
      <div className="partners-content">
        <h2 className="section-title">Đối tác</h2>
        <div className="partners-slider">
          <div className="partners-track">
            {[...PARTNERS_DATA, ...PARTNERS_DATA, ...PARTNERS_DATA].map((partner, index) => {
              const logoSrc = partner.logo?.startsWith("/")
                ? partner.logo
                : `/company/${partner.logo}`

              return (
                <div key={`${partner.name}-${index}`} className="partner-logo">
                  {partner.logo ? (
                    <Image
                      src={logoSrc}
                      alt={partner.name}
                      width={140}
                      height={60}
                      style={{ objectFit: "contain" }}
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
