"use client";

import { useLanguage } from "@/hooks/useLanguage";
import {
  useGetNewsDetailByCodeQuery,
  useGetNewsDetailQuery,
  useGetNewsQuery,
  useIncrementViewCountMutation,
} from "@/redux/slice/newsApiSlice";
import { formatDate } from "@/utils/formatters";
import { getTranslation } from "@/utils/translations";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import VideoLoadingSpinner from "../video/VideoLoadingSpinner";
import NewsCard from "./NewsCard";
import { useRouter } from "next/navigation";

interface Comment {
  id: string | number;
  user: string;
  content: string;
  date: string;
  likes: number;
}

const NewsDetailArea = () => {
  const { currentLang } = useLanguage();
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [bookmarkedItems, setBookmarkedItems] = useState<string[]>([]);
  const [comments, setComments] = useState<Comment[]>([
    {
      id: 1,
      user: "User1",
      content: "Perfect for watching",
      date: "11/10/2025",
      likes: 2,
    },
    {
      id: 2,
      user: "User1",
      content: "Perfect for watching",
      date: "11/10/2025",
      likes: 2,
    },
  ]);
  const params = useParams();
  const router = useRouter();
  const rawCode = params.code as string;
  const decodedCode = decodeURIComponent(rawCode);
  const [incrementViewCount] = useIncrementViewCountMutation();

  //
  const { data: code } = useGetNewsDetailByCodeQuery({
    code: decodedCode,
    languageCode: currentLang,
  });

  const {
    data: detail,
    isLoading,
    isFetching,
  } = useGetNewsDetailQuery({
    id: code?.id as string,
    languageCode: currentLang,
  });

  console.log(detail);

  useEffect(() => {
    if (detail?.code) {
      router.replace(`/news/read/${detail.code}`);
    }
  }, [detail, currentLang]);

  //
  const {
    data: relatedNews,
    isLoading: rnLoading,
    isFetching: rnIsFetching,
  } = useGetNewsQuery({
    sortBy: "MostViewed",
    pageSize: 6,
    languageCode: currentLang,
    categoryCode: detail?.categoryCode || undefined,
  });

  const toggleBookmark = (id: string) => {
    setBookmarkedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCommentSubmit = () => {
    if (commentText.trim()) {
      const newComment: Comment = {
        id: comments.length + 1,
        user: "User" + (comments.length + 1),
        content: commentText,
        date: new Date().toLocaleDateString("vi-VN"),
        likes: 0,
      };
      setComments([...comments, newComment]);
      setCommentText("");
    }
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
      <div className="tw-w-full tw-min-h-screen tw-flex tw-items-center tw-justify-center tw-bg-white">
        <VideoLoadingSpinner />
      </div>
    );
  }
  return (
    <div className="news-detail-area">
      {/* Back button */}
      <div className="back-button-wrapper">
        <Link href="/news" className="back-button">
          <i className="bi bi-arrow-left"></i>
        </Link>
      </div>

      {/* Title */}
      <div className="news-detail-header">
        <h1 className="news-detail-title">{detail?.title}</h1>
      </div>

      {/* Action buttons */}
      <div className="news-detail-actions">
        <button
          className={`action-btn ${liked ? "active" : ""}`}
          onClick={() => setLiked(!liked)}
        >
          <i className={`bi ${liked ? "bi-heart-fill" : "bi-heart"}`}></i>
          <span>{detail?.likes || 24}</span>
        </button>
        <button className="action-btn">
          <i className="bi bi-chat"></i>
          <span>{detail?.comments || 3}</span>
        </button>
        <button className="action-btn">
          <i className="bi bi-share"></i>
        </button>
        <button
          className={`action-btn ${bookmarked ? "active" : ""}`}
          onClick={() => setBookmarked(!bookmarked)}
        >
          <i
            className={`bi ${bookmarked ? "bi-bookmark-fill" : "bi-bookmark"}`}
          ></i>
        </button>
      </div>

      {/* Main image */}
      {detail?.image && detail?.image && (
        <div className="news-detail-image">
          <img
            src={`${process.env.NEXT_PUBLIC_IMG_BASE_URL}/${detail?.image}`}
            alt={detail?.title}
            width={1088}
            height={481}
            style={{ width: "100%", height: "auto" }}
          />
          {/* <p className="image-caption">Phối cảnh Khu công nghiệp Hải Long</p> */}
        </div>
      )}

      {detail?.content && (
        <div
          className="news-detail-content"
          dangerouslySetInnerHTML={{ __html: detail.content }}
        />
      )}

      {/* Comments section */}
      <div className="news-detail-comments">
        <h2 className="comments-title">
          {getTranslation(currentLang, "news.comments")}
        </h2>
        <div className="comments-divider"></div>

        {/* Comment list */}
        <div className="comments-list">
          {comments.map((comment) => (
            <div key={comment.id} className="comment-item">
              <div className="comment-avatar"></div>
              <div className="comment-content">
                <h3 className="comment-user">{comment.user}</h3>
                <p className="comment-text">{comment.content}</p>
                <div className="comment-meta">
                  <span className="comment-date">{comment.date}</span>
                  <button className="comment-reply">
                    {getTranslation(currentLang, "news.reply")}
                  </button>
                </div>
              </div>
              <div className="comment-actions">
                <button className="comment-like">
                  <i className="bi bi-heart"></i>
                  <span>{comment.likes}</span>
                </button>
                <button className="comment-menu">
                  <i className="bi bi-three-dots"></i>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Comment input */}
        <div className="comment-input-wrapper">
          <input
            type="text"
            className="comment-input"
            placeholder={getTranslation(currentLang, "news.writeComment")}
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleCommentSubmit()}
          />
          <button className="comment-submit" onClick={handleCommentSubmit}>
            <i className="bi bi-send"></i>
          </button>
        </div>
      </div>

      {/* Related news */}
      <div className="tw-pt-[40px] tw-px-[80px] tw-pb-[50px]">
        <div className="tw-font-extrabold tw-text-xl tw-leading-snug tw-text-[#0051cb] tw-m-0">
          <p>{getTranslation(currentLang, "news.relatedNews")}</p>
        </div>

        {rnLoading || rnIsFetching ? (
          <div className="tw-flex tw-justify-center tw-items-center">
            <VideoLoadingSpinner />
          </div>
        ) : (
          <div className="tw-grid tw-grid-cols-1 sm:tw-grid-cols-2 lg:tw-grid-cols-3 tw-gap-8 tw-mb-12">
            {relatedNews?.items.map((item) => (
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

export default NewsDetailArea;
