"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/hooks/useLanguage";
import { getTranslation } from "@/utils/translations";

interface Props {
  items: any[];
}

function NewsHeroBanner({ items }: Props) {
  const { currentLang } = useLanguage();
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);

  useEffect(() => {
    if (items.length === 0) return;

    const interval = setInterval(() => {
      setCurrentBannerIndex((prev) => (prev + 1) % items.length);
    }, 30000);

    return () => clearInterval(interval);
  }, [items.length]);

  const current = items[currentBannerIndex];

  return (
    <div
      className="relative w-full h-[320px] lg:h-[473px] bg-cover bg-center flex items-end px-6 py-10 lg:py-16 lg:px-20 transition-all duration-500 ease-in-out"
      style={{
        backgroundImage: `url(${process.env.NEXT_PUBLIC_IMG_BASE_URL}/${current?.image})`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

      {/* Text */}
      <div className="relative z-10 max-w-[1084px] w-full mx-auto">
        <h1 className="text-2xl md:text-4xl lg:text-5xl leading-tight font-extrabold text-white mb-6">
          {current?.title}
        </h1>

        <Link
          href={`/news/read/${current?.code}`}
          className="inline-flex items-center gap-3 px-6 py-3 bg-white text-black font-semibold text-[15px] leading-snug rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
        >
          {getTranslation(currentLang, "news.readMore")}
          <i className="bi bi-arrow-right text-sm" />
        </Link>
      </div>

      {/* Dots */}
      <div className="absolute bottom-7 left-0 right-0 flex justify-center gap-3 z-20">
        {items.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentBannerIndex(index)}
            className={`h-1 rounded-full transition-all duration-300 ${
              index === currentBannerIndex
                ? "w-16 bg-white"
                : "w-10 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default NewsHeroBanner;
