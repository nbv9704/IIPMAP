"use client";
// ============================================
// SERVICE CARD COMPONENT
// ============================================
import { Service } from "@/types/service.types";

interface ServiceCardProps {
  service: Service;
  index: number;
}

const ServiceCard = ({ service, index }: ServiceCardProps) => {
  return (
    <div className={`service-card ${index % 2 === 0 ? "left" : "right"}`}>
      <div className="service-card__content">
        <h3 className="service-card__title">{service.title}</h3>
        <p className="service-card__description">{service.description}</p>
        <div className="service-card__tags">
          {service.tags.map((tag, i) => (
            <span key={i} className="service-card__tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
      {index % 2 === 0 && (
        <div className="service-card__icon">
          <div className="service-card__icon-circle">
            <svg width="45" height="45" viewBox="0 0 45 45" fill="none">
              <path
                d="M22.5 0C10.08 0 0 10.08 0 22.5C0 34.92 10.08 45 22.5 45C34.92 45 45 34.92 45 22.5C45 10.08 34.92 0 22.5 0ZM22.5 40.5C12.6 40.5 4.5 32.4 4.5 22.5C4.5 12.6 12.6 4.5 22.5 4.5C32.4 4.5 40.5 12.6 40.5 22.5C40.5 32.4 32.4 40.5 22.5 40.5Z"
                fill="white"
              />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceCard;
