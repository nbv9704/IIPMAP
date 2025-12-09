"use client";

import { useLanguage } from "@/hooks/useLanguage";
import { useGetNewsQuery } from "@/redux/slice/newsApiSlice";
import "@/styles/news-detail.scss";
import "@/styles/news.scss";
import { formatDate } from "@/utils/formatters";
import { getTranslation } from "@/utils/translations";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import VideoLoadingSpinner from "../video/VideoLoadingSpinner";
import NewsCard from "./NewsCard";

const NewsArea = () => {
  const { currentLang } = useLanguage();
  const [bookmarkedItems, setBookmarkedItems] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);

  const router = useRouter();
  const searchParams = useSearchParams();

  const keywordFromUrl = searchParams.get("keyword") || "";
  const [inputKeyword, setInputKeyword] = useState(keywordFromUrl);
  const [searchKeyword, setSearchKeyword] = useState(keywordFromUrl);
  const perPage = 3;

  const { data, isLoading, isFetching } = useGetNewsQuery({
    keyword: searchKeyword,
    page: currentPage,
    pageSize: perPage,
    languageCode: currentLang,
  });
  const { data: mostViewed } = useGetNewsQuery({
    sortBy: "MostViewed",
    pageSize: perPage,
    languageCode: currentLang,
  });
  // const totalPages = Math.ceil(filteredNews.length / perPage);
  const totalPages = data ? Math.ceil(data.totalCount / perPage) : 1;

  // Reset về page 1 khi đổi text search
  useEffect(() => {
    setCurrentPage(1);
  }, [searchKeyword]);

  // Hero banner carousel - 3 tin đầu
  const heroBannerNews = data?.items.slice(0, 3) || [];

  useEffect(() => {
    if (heroBannerNews.length === 0) return;

    const interval = setInterval(() => {
      setCurrentBannerIndex((prev) => (prev + 1) % heroBannerNews.length);
    }, 30000); // 30s

    return () => clearInterval(interval);
  }, [heroBannerNews.length]);

  const toggleBookmark = (id: string) => {
    setBookmarkedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSearch = (e: any) => {
    e.preventDefault();

    const trimmed = inputKeyword.trim();
    if (!trimmed) return;

    setSearchKeyword(trimmed); // gọi API
    router.push(`/news?keyword=${encodeURIComponent(trimmed)}`); // hiện keyword lên URL
  };

  if (isLoading || isFetching) {
    return (
      <div>
        <VideoLoadingSpinner />
      </div>
    );
  }
  return (
    <div className="news-area">
      {/* Hero Banner Carousel */}
      <div
        className="tw-relative tw-w-full tw-h-[320px] lg:tw-h-[473px] tw-bg-cover tw-bg-center tw-flex tw-items-end tw-px-6 tw-py-10 lg:tw-py-16 lg:tw-px-20 tw-transition-all tw-duration-500 tw-ease-in-out"
        style={{
          backgroundImage: `url(${process.env.NEXT_PUBLIC_IMG_BASE_URL}/${heroBannerNews[currentBannerIndex]?.image})`,
        }}
      >
        {/* Overlay gradient */}
        <div
          className="tw-absolute tw-inset-0 tw-bg-gradient-to-t tw-from-black/60 tw-to-transparent"
          aria-hidden="true"
        />

        {/* Title + nút Xem thêm */}
        <div className="tw-relative tw-z-10 tw-max-w-[1084px] tw-w-full tw-mx-auto">
          <h1 className="tw-text-2xl md:tw-text-4xl lg:tw-text-5xl tw-leading-tight tw-font-extrabold tw-text-white tw-mb-6">
            {heroBannerNews[currentBannerIndex]?.title || ""}
          </h1>

          <Link
            href={`/news/read/${heroBannerNews[currentBannerIndex]?.code}`}
            className="tw-inline-flex tw-items-center tw-gap-3 tw-px-6 tw-py-3 tw-bg-white tw-text-black tw-font-semibold tw-text-[15px] tw-leading-snug tw-rounded-xl tw-shadow-lg hover:tw-shadow-xl hover:-tw-translate-y-1 tw-transition-all tw-duration-300 tw-mb-6 lg:tw-mb-0"
          >
            {getTranslation(currentLang, "news.readMore")}
            <i className="bi bi-arrow-right tw-text-sm" />
          </Link>
        </div>

        {/* Chấm chuyển slide */}
        <div className="tw-absolute tw-bottom-7 tw-left-0 tw-right-0 tw-flex tw-justify-center tw-gap-3 tw-z-20">
          {heroBannerNews.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentBannerIndex(index)}
              className={`
                tw-h-1 tw-rounded-full tw-transition-all tw-duration-300
                ${
                  index === currentBannerIndex
                    ? "tw-w-16 tw-bg-white"
                    : "tw-w-10 tw-bg-white/40 hover:tw-bg-white/70"
                }
              `}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="container">
        {/* Search + title */}
        <div className="md:tw-flex md:tw-justify-between md:tw-items-center tw-my-8 tw-mt-10 lg:tw-mt-12">
          <div className="tw-m-0">
            <h2 className="tw-font-extrabold tw-text-sm tw-mb-5 md:tw-mb-0 md:tw-text-xl tw-leading-snug tw-text-[#0051cb]">
              {getTranslation(currentLang, "news.latest")}
            </h2>
          </div>

          <form
            onSubmit={handleSearch}
            className="tw-relative tw-w-full md:tw-w-[450px]"
          >
            <input
              type="text"
              placeholder={getTranslation(currentLang, "common.search")}
              value={inputKeyword}
              onChange={(e) => setInputKeyword(e.target.value)}
              className="tw-w-full tw-py-3 tw-pl-7 tw-pr-14 tw-bg-white tw-border-2 tw-border-gray-200 tw-rounded-full tw-font-montserrat tw-text-[15px] tw-leading-5 tw-text-gray-900 focus:tw-outline-none focus:tw-border-[#0051cb]  hover:tw-border-gray-300 hover:tw-shadow-md tw-transition-all tw-duration-300 placeholder:tw-text-gray-400"
            />
            <button
              type="submit"
              className="tw-absolute tw-right-4 tw-top-1/2 -tw-translate-y-1/2 tw-text-gray-500 hover:tw-text-gray-700 tw-text-2xl"
            >
              <i className="bi bi-search" />
            </button>
          </form>
        </div>

        {/* Danh sách tin */}
        <div className="tw-grid tw-grid-cols-1 sm:tw-grid-cols-2 lg:tw-grid-cols-1 tw-gap-8 tw-mb-12 tw-mt-10">
          {data?.items.length === 0 ? (
            <div className="tw-text-center tw-py-16 tw-text-gray-500 tw-text-lg">
              {getTranslation(currentLang, "common.noResults") ||
                "Không tìm thấy kết quả phù hợp"}
            </div>
          ) : (
            data?.items.map((item) => (
              <Link
                href={`/news/read/${item.code}`}
                key={item.id}
                className="tw-group tw-block  tw-transition-all tw-duration-500 tw-ease-out hover:-tw-translate-y-2 lg:hover:-tw-translate-y-3 tw-shadow-md lg:tw-shadow-none tw-border-b-2 tw-pb-6"
              >
                <div className="tw-flex tw-flex-col lg:tw-flex-row tw-gap-x-10 lg:tw-pr-6">
                  <div className="tw-relative tw-overflow-hidden tw-rounded-t-2xl lg:tw-rounded-l-2xl">
                    <div className="tw-bg-gray-100">
                      <img
                        src={`${process.env.NEXT_PUBLIC_IMG_BASE_URL}/${item.image}`}
                        alt={item.title}
                        className="tw-w-[430px] tw-h-[280px] tw-object-cover tw-transition-transform tw-duration-700 tw-ease-out group-hover:tw-scale-110"
                      />
                    </div>
                  </div>

                  <div className="tw-flex-1 tw-flex tw-flex-col tw-p-4 lg:tw-p-0">
                    <span className="tw-text-xs tw-text-gray-500 tw-font-medium tw-mb-1">
                      {item.categoryName || "N/A"}
                    </span>
                    <h3 className="tw-font-bold tw-text-base lg:tw-text-lg tw-leading-tight tw-text-[#0051cb] tw-line-clamp-3 tw-min-h-[70px] tw-flex tw-items-center">
                      {item.title}
                    </h3>

                    {item.viewCount && (
                      <p className="tw-text-sm lg:tw-text-base tw-text-gray-700 tw-line-clamp-2 lg:tw-line-clamp-4 tw-leading-relaxed">
                        {item.viewCount}
                      </p>
                    )}

                    <div className="tw-mt-auto tw-flex tw-justify-between tw-items-center">
                      <span className="tw-text-sm tw-text-gray-500">
                        {formatDate(item.approvedTime)}
                      </span>

                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          toggleBookmark(item.id);
                        }}
                        className="tw-rounded-full tw-transition-all tw-duration-300"
                      >
                        <i
                          className={`bi tw-text-xl ${
                            bookmarkedItems.includes(item.id)
                              ? "bi-bookmark-fill tw-text-[#0051cb]"
                              : "bi-bookmark tw-text-gray-400"
                          } hover:tw-text-[#0051cb]`}
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>

        {/* Pagination */}
        <div className="pagination-wrapper">
          <button
            className="page-btn"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            {"<"}
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              className={`page-btn ${currentPage === page ? "active" : ""}`}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>
          ))}

          <button
            className="page-btn"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
          >
            {">"}
          </button>
        </div>

        {/* Được đọc nhiều nhất */}
        <div className="tw-font-extrabold tw-text-xl tw-leading-snug tw-text-[#0051cb] tw-m-0">
          <p>{getTranslation(currentLang, "news.mostRead")}</p>
        </div>

        <div className="tw-grid tw-grid-cols-1 sm:tw-grid-cols-2 lg:tw-grid-cols-3 tw-gap-8 tw-mb-12">
          {mostViewed?.items.map((item) => (
            <NewsCard
              key={item.id}
              item={item}
              bookmarkedItems={bookmarkedItems}
              toggleBookmark={toggleBookmark}
              formatDate={formatDate}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsArea;
