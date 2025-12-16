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
      className="tw-relative tw-w-full tw-h-[320px] lg:tw-h-[473px] tw-bg-cover tw-bg-center tw-flex tw-items-end tw-px-6 tw-py-10 lg:tw-py-16 lg:tw-px-20 tw-transition-all tw-duration-500 tw-ease-in-out"
      style={{
        backgroundImage: `url(${process.env.NEXT_PUBLIC_IMG_BASE_URL}/${current?.image})`,
      }}
    >
      {/* Overlay */}
      <div className="tw-absolute tw-inset-0 tw-bg-gradient-to-t tw-from-black/60 tw-to-transparent" />

      {/* Text */}
      <div className="tw-relative tw-z-10 tw-max-w-[1084px] tw-w-full tw-mx-auto">
        <h1 className="tw-text-2xl md:tw-text-4xl lg:tw-text-5xl tw-leading-tight tw-font-extrabold tw-text-white tw-mb-6">
          {current?.title}
        </h1>

        <Link
          href={`/news/read/${current?.code}`}
          className="tw-inline-flex tw-items-center tw-gap-3 tw-px-6 tw-py-3 tw-bg-white tw-text-black tw-font-semibold tw-text-[15px] tw-leading-snug tw-rounded-xl tw-shadow-lg hover:tw-shadow-xl hover:-tw-translate-y-1 tw-transition-all tw-duration-300"
        >
          {getTranslation(currentLang, "news.readMore")}
          <i className="bi bi-arrow-right tw-text-sm" />
        </Link>
      </div>

      {/* Dots */}
      <div className="tw-absolute tw-bottom-7 tw-left-0 tw-right-0 tw-flex tw-justify-center tw-gap-3 tw-z-20">
        {items.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentBannerIndex(index)}
            className={`tw-h-1 tw-rounded-full tw-transition-all tw-duration-300 ${
              index === currentBannerIndex
                ? "tw-w-16 tw-bg-white"
                : "tw-w-10 tw-bg-white/40 hover:tw-bg-white/70"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default NewsHeroBanner;
