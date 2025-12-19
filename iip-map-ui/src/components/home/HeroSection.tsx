"use client";

import { useLanguage } from "@/hooks/useLanguage";
import { getTranslation } from "@/utils/translations";
import { useZones } from "@/hooks/useZones";
import { useGetBannerQuery } from "@/redux/slice/bannerApiSlice";

function HeroSection() {
  const { currentLang } = useLanguage();
  const { data } = useGetBannerQuery({ Type: 0, LanguageCode: currentLang });
  const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_IMG_BASE_URL;
  const { zones: allZones, isLoading } = useZones({ limit: 10000 });

  // Tính toán stats từ data
  const kcnCount = allZones.filter((zone) => zone.kind === "KCN").length;
  const ccnCount = allZones.filter((zone) => zone.kind === "CCN").length;

  // Tính tổng diện tích quỹ đất (ha)
  const totalLandArea = allZones.reduce((sum, zone) => {
    const area = parseFloat(zone.area.replace(/[^\d.]/g, "")) || 0;
    return sum + area;
  }, 0);

  // Format số với dấu phẩy (1,000)
  const formatNumber = (num: number) => {
    return num.toLocaleString("en-US");
  };

  // Format diện tích (làm tròn và thêm "ha")
  const formatArea = (area: number) => {
    return `${formatNumber(Math.round(area))} ha`;
  };

  const heroStats = [
    {
      label: getTranslation(currentLang, "home.stats.industrialParks"),
      value: isLoading ? "..." : formatNumber(kcnCount),
    },
    {
      label: getTranslation(currentLang, "home.stats.industrialClusters"),
      value: isLoading ? "..." : formatNumber(ccnCount),
    },
    {
      label: getTranslation(currentLang, "home.stats.landArea"),
      value: isLoading ? "..." : formatArea(totalLandArea),
    },
    {
      label: getTranslation(currentLang, "home.stats.aiIntegration"),
      value: "Angel AI",
    },
  ];
  const backgroundStyle =
    data && data.length > 0 && data[0].dynamics?.length > 0
      ? `url(${IMAGE_BASE_URL}/${data[0].dynamics[0].img}) center/cover no-repeat`
      : "linear-gradient(130deg, #002a9b 0%, #0f9bff 60%, #1a55c0 100%)";

  return (
    <section className="hero-section" style={{ background: backgroundStyle }}>
      <div className="overlay" />
      <div className="hero-inner">
        <div className="digital-badge">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#a78bfa"
              d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
            />
            <path
              fill="#60a5fa"
              d="M18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z"
            />
            <path
              fill="#60a5fa"
              d="M16.894 20.567L16.5 22.5l-.394-1.933a2.25 2.25 0 00-1.423-1.423L12.75 18.75l1.933-.394a2.25 2.25 0 001.423-1.423l.394-1.933.394 1.933a2.25 2.25 0 001.423 1.423l1.933.394-1.933.394a2.25 2.25 0 00-1.423 1.423z"
            />
          </svg>
          {getTranslation(currentLang, "home.hero.badge")}
        </div>
        <h1 className="hero-title">
          {getTranslation(currentLang, "home.hero.title")}
        </h1>
        <div className="hero-stats">
          {heroStats.map((stat, index) => (
            <div
              key={stat.label}
              className={`stat-card-wrapper stat-card-${index + 1}`}
            >
              <div className="stat-card-circles">
                <div className="circle circle-1"></div>
                <div className="circle circle-2"></div>
              </div>
              <div className="stat-card-blur"></div>
              <div className="stat-card-content">
                <span>{stat.label}</span>
                <h3>{stat.value}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
