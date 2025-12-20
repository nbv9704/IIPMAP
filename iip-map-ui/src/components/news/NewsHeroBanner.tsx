"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

interface Props {
  items: any[];
}

function NewsHeroBanner({ items }: Props) {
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
    <Link
      href={`/news/read/${current?.code}`}
      className="tw-relative tw-block tw-w-full tw-h-[320px] lg:tw-h-[473px] tw-bg-cover tw-bg-center tw-transition-all tw-duration-500 tw-ease-in-out tw-cursor-pointer hover:tw-opacity-95"
      style={{
        backgroundImage: `url(${process.env.NEXT_PUBLIC_IMG_BASE_URL}/${current?.image})`,
      }}
    >
      {/* Overlay */}
      <div className="tw-absolute tw-inset-0 tw-bg-gradient-to-t tw-from-black/60 tw-to-transparent" />

      {/* Dots */}
      <div className="tw-absolute tw-bottom-7 tw-left-0 tw-right-0 tw-flex tw-justify-center tw-gap-3 tw-z-20">
        {items.map((_, index) => (
          <button
            key={index}
            onClick={(e) => {
              e.preventDefault();
              setCurrentBannerIndex(index);
            }}
            className={`tw-h-1 tw-rounded-full tw-transition-all tw-duration-300 ${
              index === currentBannerIndex
                ? "tw-w-16 tw-bg-white"
                : "tw-w-10 tw-bg-white/40 hover:tw-bg-white/70"
            }`}
          />
        ))}
      </div>
    </Link>
  );
}

export default NewsHeroBanner;
