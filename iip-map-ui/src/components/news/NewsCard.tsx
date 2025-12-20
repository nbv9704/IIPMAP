import { useIncrementViewCountMutation } from "@/redux/slice/newsApiSlice";
import { News } from "@/types/new";
import Link from "next/link";

export default function NewsCard({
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
    <Link
      href={`/news/read/${item.code}`}
      onClick={() => handleViewCount(item.id)}
      className="tw-group tw-block tw-rounded-2xl tw-overflow-hidden tw-bg-white tw-shadow-md hover:tw-shadow-xl tw-transition-all tw-duration-500 tw-ease-out hover:-tw-translate-y-3 tw-cursor-pointer"
    >
      {/* Image */}
      <div className="tw-relative tw-overflow-hidden tw-rounded-t-2xl">
        <div className="tw-w-full tw-aspect-[4/3] tw-bg-gray-100 tw-relative">
          <img
            src={`${process.env.NEXT_PUBLIC_IMG_BASE_URL}/${item.image}`}
            alt={item.title}
            className="
              tw-absolute tw-inset-0 
              tw-w-full tw-h-full 
              tw-object-cover 
              tw-transition-transform tw-duration-700 tw-ease-out 
              group-hover:tw-scale-110
            "
          />
        </div>
      </div>

      {/* Content */}
      <div className="tw-p-4 tw-pb-5">
        <span className="tw-text-xs tw-text-gray-500 tw-font-medium tw-mb-1">
          {item.categoryName || item.categoryCode || "Tin tức"}
        </span>

        {/* Title */}
        <h3
          className="
          tw-font-bold tw-text-base tw-leading-tight tw-text-[#0051cb]
          tw-overflow-hidden tw-mb-2
        "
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

        {/* Sub-content */}
        <p 
          className="tw-mt-2 tw-text-sm tw-text-gray-600 tw-leading-snug tw-overflow-hidden"
          style={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            minHeight: '2.4em',
            maxHeight: '2.4em'
          }}
        >
          {item.subContent?.trim() || ""}
        </p>

        {/* Footer */}
        <div className="tw-mt-4 tw-flex tw-justify-between tw-items-center">
          <span className="tw-text-sm tw-text-gray-500">
            {formatDate(item.approvedTime)}
          </span>

          <button
            onClick={(e) => {
              e.preventDefault();
              toggleBookmark(String(item.id));
            }}
            className="tw-rounded-full tw-transition-all tw-duration-300 hover:tw-bg-blue-50 hover:tw-scale-110"
          >
            <i
              className={`bi tw-text-xl ${
                bookmarkedItems.includes(String(item.id))
                  ? "bi-bookmark-fill tw-text-[#0051cb]"
                  : "bi-bookmark tw-text-gray-400"
              } hover:tw-text-[#0051cb]`}
            />
          </button>
        </div>
      </div>
    </Link>
  );
}
