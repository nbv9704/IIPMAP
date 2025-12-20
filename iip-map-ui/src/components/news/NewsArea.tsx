"use client";

import { useLanguage } from "@/hooks/useLanguage";
import {
  useGetNewsQuery,
  useIncrementViewCountMutation,
} from "@/redux/slice/newsApiSlice";
import "@/styles/news-detail.scss";
import "@/styles/news.scss";
import { formatDate } from "@/utils/formatters";
import { getTranslation } from "@/utils/translations";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import LoadingSpinner from "../common/LoadingSpinner";
import NewsCard from "./NewsCard";
import NewsHeroBanner from "./NewsHeroBanner";
import NewsListHorizontal from "./NewsListHorizontal";

const NewsArea = () => {
  const { currentLang } = useLanguage();
  const [bookmarkedItems, setBookmarkedItems] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const router = useRouter();
  const searchParams = useSearchParams();
  const keywordFromUrl = searchParams.get("keyword") || "";
  const [inputKeyword, setInputKeyword] = useState(keywordFromUrl);
  const perPage = 3;
  const params = useParams();
  const code = params?.code as string;

  const [incrementViewCount] = useIncrementViewCountMutation();

  const { data, isLoading, isFetching, error } = useGetNewsQuery({
    keyword: keywordFromUrl,
    page: currentPage,
    pageSize: perPage,
    languageCode: currentLang,
    categoryCode: code,
  });

  // Debug logging
  useEffect(() => {
    console.group("📰 News API Debug");
    console.log("Query Parameters:", {
      keyword: keywordFromUrl,
      page: currentPage,
      pageSize: perPage,
      languageCode: currentLang,
      categoryCode: code,
    });
    console.log("Response Data:", data);
    console.log("Error:", error);
    
    if (data) {
      console.log(`✅ Found ${data.totalCount} news items`);
      
      // Log first item fields for debugging
      if (data.items && data.items.length > 0) {
        console.log("🔍 First Item Fields:", data.items[0]);
        console.log("📋 Available Fields:", Object.keys(data.items[0]));
      }
      
      if (data.totalCount === 0) {
        console.warn("⚠️ No news found. Check:");
        console.warn("  1. News Status = Approved in admin UI");
        console.warn("  2. ValidFrom/ValidTo dates are correct");
        console.warn("  3. News has Vietnamese (vi) translation");
        console.warn("  4. News has CategoryId assigned");
        console.warn("  📖 See NEWS_QUICK_FIX_GUIDE.md for help");
      }
    }
    
    if (error) {
      console.error("❌ API Error:", error);
      console.error("  Check:");
      console.error("  1. Backend is running at https://localhost:44304");
      console.error("  2. SSL certificate is trusted");
      console.error("  3. CORS is configured correctly");
      console.error("  📖 See NEWS_DEBUG_CHECKLIST.md for help");
    }
    
    console.groupEnd();
  }, [data, error, keywordFromUrl, currentPage, currentLang, code]);

  const {
    data: mostViewed,
    isLoading: mvLoading,
    isFetching: mvIsFetching,
  } = useGetNewsQuery({
    sortBy: "MostViewed",
    pageSize: perPage,
    languageCode: currentLang,
  });

  const totalPages = data ? Math.ceil(data.totalCount / perPage) : 1;

  useEffect(() => {
    setCurrentPage(1);
  }, [keywordFromUrl, code]);

  const heroBannerNews = data?.items?.slice(0, 3) ?? [];

  const toggleBookmark = (id: string) => {
    setBookmarkedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSearch = (e: any) => {
    e.preventDefault();

    const trimmed = inputKeyword.trim();
    if (!trimmed) return;

    setCurrentPage(1);

    router.push(`?keyword=${encodeURIComponent(trimmed)}`);
  };

  const handleViewCount = async (id: string) => {
    try {
      await incrementViewCount(id).unwrap();
    } catch (error) {
      console.log(error);
    }
  };

  if (isLoading || isFetching) {
    return (
      <div className="tw-w-full tw-min-h-screen tw-flex tw-items-center tw-justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="tw-w-full tw-min-h-screen tw-flex tw-items-center tw-justify-center">
        <div className="tw-text-center tw-p-8">
          <h2 className="tw-text-2xl tw-font-bold tw-text-red-600 tw-mb-4">
            {getTranslation(currentLang, "common.error") || "Lỗi"}
          </h2>
          <p className="tw-text-gray-600 tw-mb-4">
            Không thể tải tin tức. Vui lòng kiểm tra kết nối backend.
          </p>
          <pre className="tw-text-left tw-bg-gray-100 tw-p-4 tw-rounded tw-text-sm tw-overflow-auto">
            {JSON.stringify(error, null, 2)}
          </pre>
        </div>
      </div>
    );
  }

  return (
    <div className="news-area">
      <NewsHeroBanner items={heroBannerNews} />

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
              <NewsListHorizontal
                key={item.id}
                item={item}
                bookmarkedItems={bookmarkedItems}
                toggleBookmark={toggleBookmark}
                formatDate={formatDate}
                handleViewCount={handleViewCount}
              />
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

        {mvLoading || mvIsFetching ? (
          <div className="tw-flex tw-justify-center tw-items-center">
            <LoadingSpinner />
          </div>
        ) : (
          <div className="tw-grid tw-grid-cols-1 sm:tw-grid-cols-2 lg:tw-grid-cols-3 tw-gap-8 tw-mb-12">
            {mostViewed?.items.map((item) => (
              <NewsCard
                key={item.id}
                item={item}
                bookmarkedItems={bookmarkedItems}
                toggleBookmark={toggleBookmark}
                formatDate={formatDate}
                handleViewCount={handleViewCount}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsArea;
