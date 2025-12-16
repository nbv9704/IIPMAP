"use client";
// ============================================
// SERVICES PAGE CLIENT
// ============================================
import { useEffect } from "react";
import HeaderIIP from "@/layouts/headers/HeaderIIP";
import FooterIIP from "@/layouts/footers/FooterIIP";
import ServiceCard from "@/components/services/ServiceCard";
import ContactForm from "@/components/services/ContactForm";
import { useLanguage } from "@/hooks/useLanguage";
import { getTranslation } from "@/utils/translations";
import { servicesData } from "@/data/servicesData";
import "@/styles/services.scss";

const ServicesPageClient = () => {
  const { currentLang } = useLanguage();

  useEffect(() => {
    document.title = `${getTranslation(currentLang, "pageTitle.services")} - ${getTranslation(currentLang, "pageTitle.siteName")}`;
  }, [currentLang]);

  return (
    <>
      <HeaderIIP />

      {/* Hero Section */}
      <div className="services-hero">
        <div className="services-hero__overlay" />
        <h1 className="services-hero__title">TỔNG QUAN DỊCH VỤ CỦA IIP</h1>
      </div>

      {/* Services Content */}
      <div className="services-content">
        <div className="services-container">
          <div className="services-grid">
            {servicesData.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <ContactForm />

      <FooterIIP />
    </>
  );
};

export default ServicesPageClient;
