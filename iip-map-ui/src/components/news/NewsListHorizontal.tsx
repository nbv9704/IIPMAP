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
              {item.categoryName || item.categoryCode || "Tin tức"}
            </span>
            <h3 
              className="tw-font-bold tw-text-base lg:tw-text-lg tw-leading-tight tw-text-[#0051cb] tw-overflow-hidden tw-mb-2"
              style={{
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical',
                minHeight: '3.6em',
                maxHeight: '3.6em'
              }}
            >
              {item.title}
            </h3>

            {item.subContent && (
              <p 
                className="tw-text-sm lg:tw-text-base tw-text-gray-700 tw-leading-relaxed tw-overflow-hidden tw-mb-2"
                style={{
                  display: '-webkit-box',
                  WebkitLineClamp: window.innerWidth >= 1024 ? 4 : 2,
                  WebkitBoxOrient: 'vertical'
                }}
              >
                {item.subContent.trim()}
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
    </div>
  );
}

export default NewsListHorizontal;
