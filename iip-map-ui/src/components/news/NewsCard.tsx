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
      className="group block rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-all duration-500 ease-out hover:-translate-y-3 cursor-pointer"
    >
      {/* Image */}
      <div className="relative overflow-hidden rounded-t-2xl">
        <div className="w-full aspect-[4/3] bg-gray-100 relative">
          <img
            src={`${process.env.NEXT_PUBLIC_IMG_BASE_URL}/${item.image}`}
            alt={item.title}
            className="
              absolute inset-0 
              w-full h-full 
              object-cover 
              transition-transform duration-700 ease-out 
              group-hover:scale-110
            "
          />
        </div>
      </div>

      {/* Content */}
      <div className="p-4 pb-5">
        <span className="text-xs text-gray-500 font-medium mb-1">
          {item.categoryName || "N/A"}
        </span>

        {/* Title */}
        <h3
          className="
          font-bold text-base leading-tight text-[#0051cb]
          line-clamp-3 h-[72px] flex items-start
        "
        >
          {item.title}
        </h3>

        {/* Sub-content */}
        <p className="mt-2 text-sm text-gray-600 line-clamp-2 leading-snug h-[40px]">
          {item.subContent}
        </p>

        {/* Footer */}
        <div className="mt-4 flex justify-between items-center">
          <span className="text-sm text-gray-500">
            {formatDate(item.approvedTime)}
          </span>

          <button
            onClick={(e) => {
              e.preventDefault();
              toggleBookmark(String(item.id));
            }}
            className="rounded-full transition-all duration-300 hover:bg-blue-50 hover:scale-110"
          >
            <i
              className={`bi text-xl ${
                bookmarkedItems.includes(String(item.id))
                  ? "bi-bookmark-fill text-[#0051cb]"
                  : "bi-bookmark text-gray-400"
              } hover:text-[#0051cb]`}
            />
          </button>
        </div>
      </div>
    </Link>
  );
}
