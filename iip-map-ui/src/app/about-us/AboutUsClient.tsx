// ============================================
// IMPORTS
// ============================================
"use client"
import "@/styles/about-us.scss"
import "@/styles/services.scss"
import HeroSection from "@/components/about-us/HeroSection"
import IntroSection from "@/components/about-us/IntroSection"
import MissionSection from "@/components/about-us/MissionSection"
import CustomersSection from "@/components/about-us/CustomersSection"
import PartnersSection from "@/components/about-us/PartnersSection"
import WhyChooseSection from "@/components/about-us/WhyChooseSection"
import ContactForm from "@/components/services/ContactForm"
import { useLanguage } from "@/hooks/useLanguage"
import { useGetBannerQuery } from "@/redux/slice/bannerApiSlice"

// ============================================
// COMPONENT: AboutUsClient
// ============================================
const AboutUsClient = () => {
  const { currentLang } = useLanguage();

  const { data } = useGetBannerQuery({
    Type: 8,
    LanguageCode: currentLang,
  });  return (
    <div className="about-us-page">
      <HeroSection />
      <IntroSection />
      <MissionSection />
      <CustomersSection />
      <PartnersSection data={data ?? []} />
      <WhyChooseSection />
      <ContactForm />
    </div>
  )
}

export default AboutUsClient;

