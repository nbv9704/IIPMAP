"use client";
import { News } from "@/types/new";
import Link from "next/link";

function NewsListHorizontal({
  item,
  bookmarkedItems,
  toggleBookmark,
  formatDate,
  handleViewCount,
}: {
  item: News;
  bookmarkedItems: string[];
  toggleBookmark: (id: string) => void;
  formatDate: (date: string) => string;
  handleViewCount: (id: string) => void;
}) {
  return (
    <div className="news-list-horizontal">
      <Link
        href={`/news/read/${item.code}`}
        key={item.id}
        onClick={() => handleViewCount(item.id)}
        className="group block  transition-all duration-500 ease-out hover:-translate-y-2 lg:hover:-translate-y-3 shadow-md lg:shadow-none border-b-2 pb-6"
      >
        <div className="flex flex-col lg:flex-row gap-x-10 lg:pr-6">
          <div className="relative overflow-hidden rounded-t-2xl lg:rounded-l-2xl">
            <div className="bg-gray-100">
              <img
                src={`${process.env.NEXT_PUBLIC_IMG_BASE_URL}/${item.image}`}
                alt={item.title}
                className="w-[430px] h-[280px] object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
            </div>
          </div>

          <div className="flex-1 flex flex-col p-4 lg:p-0">
            <span className="text-xs text-gray-500 font-medium mb-1">
              {item.categoryName || "N/A"}
            </span>
            <h3 className="font-bold text-base lg:text-lg leading-tight text-[#0051cb] line-clamp-3 min-h-[70px] flex items-center">
              {item.title}
            </h3>

            {item.viewCount && (
              <p className="text-sm lg:text-base text-gray-700 line-clamp-2 lg:line-clamp-4 leading-relaxed">
                {item.viewCount}
              </p>
            )}

            <div className="mt-auto flex justify-between items-center">
              <span className="text-sm text-gray-500">
                {formatDate(item.approvedTime)}
              </span>

              <button
                onClick={(e) => {
                  e.preventDefault();
                  toggleBookmark(item.id);
                }}
                className="rounded-full transition-all duration-300"
              >
                <i
                  className={`bi text-xl ${
                    bookmarkedItems.includes(item.id)
                      ? "bi-bookmark-fill text-[#0051cb]"
                      : "bi-bookmark text-gray-400"
                  } hover:text-[#0051cb]`}
                />
              </button>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default NewsListHorizontal;
