// ============================================
// IMPORTS
// ============================================
"use client";
import { useLanguage } from "@/hooks/useLanguage";
import { getTranslation } from "@/utils/translations";

// ============================================
// COMPONENT: NewsNotFound
// ============================================
const NewsNotFound = () => {
  // ========== Hooks ==========
  const { currentLang } = useLanguage();

  // ========== Render ==========
  return (
    <div className="not-found-page">
      <h1>{getTranslation(currentLang, 'news.notFound')}</h1>
    </div>
  );
};

export default NewsNotFound;
