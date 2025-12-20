"use client";
// ============================================
// SERVICE CARD COMPONENT
// ============================================
import { Service } from "@/types/service.types";
import {
  TrendingUp,
  Briefcase,
  FileCheck,
  FileText,
  Calculator,
  Network,
  MapPin,
  Handshake,
  BarChart3,
  Building2,
  Users,
} from "lucide-react";

interface ServiceCardProps {
  service: Service;
  index: number;
}

const iconMap = {
  TrendingUp,
  Briefcase,
  FileCheck,
  FileText,
  Calculator,
  Network,
  MapPin,
  Handshake,
  BarChart3,
  Building2,
  Users,
};

const ServiceCard = ({ service }: ServiceCardProps) => {
  const IconComponent = service.icon ? iconMap[service.icon as keyof typeof iconMap] : TrendingUp;

  return (
    <div className="service-card">
      <div className="service-card__icon">
        <div className="service-card__icon-circle">
          <IconComponent size={40} color="white" strokeWidth={2} />
        </div>
      </div>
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
    </div>
  );
};

export default ServiceCard;
