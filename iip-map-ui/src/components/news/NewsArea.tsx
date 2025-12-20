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

  const { data, isLoading, isFetching } = useGetNewsQuery({
    keyword: keywordFromUrl,
    page: currentPage,
    pageSize: perPage,
    languageCode: currentLang,
    categoryCode: code,
  });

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
      <div className="w-full min-h-screen flex items-center justify-center bg-white">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="news-area">
      <NewsHeroBanner items={heroBannerNews} />

      <div className="container">
        {/* Search + title */}
        <div className="md:flex md:justify-between md:items-center my-8 mt-10 lg:mt-12">
          <div className="m-0">
            <h2 className="font-extrabold text-sm mb-5 md:mb-0 md:text-xl leading-snug text-[#0051cb]">
              {getTranslation(currentLang, "news.latest")}
            </h2>
          </div>

          <form
            onSubmit={handleSearch}
            className="relative w-full md:w-[450px]"
          >
            <input
              type="text"
              placeholder={getTranslation(currentLang, "common.search")}
              value={inputKeyword}
              onChange={(e) => setInputKeyword(e.target.value)}
              className="w-full py-3 pl-7 pr-14 bg-white border-2 border-gray-200 rounded-full font-montserrat text-[15px] leading-5 text-gray-900 focus:outline-none focus:border-[#0051cb]  hover:border-gray-300 hover:shadow-md transition-all duration-300 placeholder:text-gray-400"
            />
            <button
              type="submit"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 text-2xl"
            >
              <i className="bi bi-search" />
            </button>
          </form>
        </div>

        {/* Danh sách tin */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-8 mb-12 mt-10">
          {data?.items.length === 0 ? (
            <div className="text-center py-16 text-gray-500 text-lg">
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
        <div className="font-extrabold text-xl leading-snug text-[#0051cb] m-0">
          <p>{getTranslation(currentLang, "news.mostRead")}</p>
        </div>

        {mvLoading || mvIsFetching ? (
          <div className="flex justify-center items-center">
            <LoadingSpinner />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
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
