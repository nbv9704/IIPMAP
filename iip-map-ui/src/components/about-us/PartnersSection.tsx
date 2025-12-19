"use client";
import { Banner } from "@/types/banner";

const PartnersSection = ({ data }: { data: Banner[] }) => {
  const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_IMG_BASE_URL;

  const images =
    data && data.length > 0
      ? (() => {
          const dynamic = data[0].dynamics?.[0];

          if (!dynamic) return [];

          let parsedImages: string[] = [];

          if (typeof dynamic.images === "string") {
            try {
              parsedImages = JSON.parse(dynamic.images);
            } catch (e) {
              console.error("Images JSON parse error:", e);
            }
          }

          return parsedImages;
        })()
      : [];
  return (
    <section className="about-partners-section">
      <div className="partners-content">
        <h2 className="section-title">Đối tác</h2>
        <div className="partners-slider">
          <div className="partners-track">
            {[...images, ...images, ...images].map((img, index) => {
              const imgUrl = `${IMAGE_BASE_URL}/${img}`;

              return (
                <div key={index} className="partner-logo">
                  <img
                    src={imgUrl}
                    alt={`partner-${index}`}
                    width={140}
                    height={60}
                    style={{ objectFit: "contain" }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
