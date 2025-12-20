// ============================================
// USE NEWS HOOK
// ============================================

import { useState, useEffect, useCallback } from "react"
import { NewsDto, NewsCategoryDto, NewsQueryParams } from "@/types/news.api.types"
import { fetchNews, fetchNewsBySlug, fetchFeaturedNews, fetchNewsCategories } from "@/services/newsService"

/**
 * Hook options for fetching news list
 */
interface UseNewsOptions extends NewsQueryParams {
  enabled?: boolean // Auto-fetch on mount
  languageCode?: string // Language code (vi, en, etc.)
  search?: string // Alias for keyword
  category?: string // Alias for categoryCode
}

/**
 * Hook result for news list
 */
interface UseNewsResult {
  news: NewsDto[]
  total: number
  page: number
  totalPages: number
  hasMore: boolean
  isLoading: boolean
  error: string | null
  refetch: () => void
}

/**
 * Custom hook for fetching news list
 * 
 * @example
 * ```tsx
 * const { news, isLoading, error } = useNews({
 *   category: "investment",
 *   featured: true,
 *   page: 1,
 *   pageSize: 10
 * })
 * ```
 */
export function useNews(options: UseNewsOptions = {}): UseNewsResult {
  const {
    page = 1,
    pageSize = 10,
    search,
    category,
    sortBy,
    languageCode = 'vi',
    enabled = true,
  } = options

  const [news, setNews] = useState<NewsDto[]>([])
  const [total, setTotal] = useState(0)
  const [currentPage, setCurrentPage] = useState(page)
  const [totalPages, setTotalPages] = useState(0)
  const [hasMore, setHasMore] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchNewsData = useCallback(async () => {
    if (!enabled) return

    setIsLoading(true)
    setError(null)

    try {
      const params: NewsQueryParams = {
        page,
        pageSize,
        keyword: search,
        categoryCode: category,
        sortBy,
        languageCode,
      }

      const data = await fetchNews(params)
      
      // Backend returns PagedResultDto<T> with items and totalCount
      setNews(data.items)
      setTotal(data.totalCount)
      setCurrentPage(page)
      const calculatedTotalPages = Math.ceil(data.totalCount / pageSize)
      setTotalPages(calculatedTotalPages)
      setHasMore(page < calculatedTotalPages)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch news")
      console.error("Error in useNews:", err)
    } finally {
      setIsLoading(false)
    }
  }, [page, pageSize, search, category, sortBy, languageCode, enabled])

  useEffect(() => {
    fetchNewsData()
  }, [fetchNewsData])

  return {
    news,
    total,
    page: currentPage,
    totalPages,
    hasMore,
    isLoading,
    error,
    refetch: fetchNewsData,
  }
}

/**
 * Hook for fetching single news by slug
 * 
 * @example
 * ```tsx
 * const { news, isLoading } = useNewsDetail("khu-cong-nghiep-moi")
 * ```
 */
export function useNewsDetail(slug: string | null) {
  const [news, setNews] = useState<NewsDto | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!slug) {
      setNews(null)
      return
    }

    const fetchNewsDetail = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const data = await fetchNewsBySlug(slug)
        setNews(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch news detail")
        console.error("Error in useNewsDetail:", err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchNewsDetail()
  }, [slug])

  return { news, isLoading, error }
}

/**
 * Hook for fetching featured news
 * 
 * @example
 * ```tsx
 * const { news, isLoading } = useFeaturedNews(5)
 * ```
 */
export function useFeaturedNews(limit: number = 5) {
  const [news, setNews] = useState<NewsDto[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchFeatured = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const data = await fetchFeaturedNews(limit)
        setNews(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch featured news")
        console.error("Error in useFeaturedNews:", err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchFeatured()
  }, [limit])

  return { news, isLoading, error }
}

/**
 * Hook for fetching news categories
 * 
 * @example
 * ```tsx
 * const { categories, isLoading } = useNewsCategories()
 * ```
 */
export function useNewsCategories() {
  const [categories, setCategories] = useState<NewsCategoryDto[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchCategories = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const data = await fetchNewsCategories()
        setCategories(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch categories")
        console.error("Error in useNewsCategories:", err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchCategories()
  }, [])

  return { categories, isLoading, error }
}
