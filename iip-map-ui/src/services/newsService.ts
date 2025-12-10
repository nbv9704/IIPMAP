// ============================================
// NEWS SERVICE - API Abstraction Layer
// ============================================

import { NewsDto, NewsCategoryDto, NewsQueryParams, PaginatedNewsResponse } from "@/types/news.api.types"

/**
 * News Service Configuration
 * Khi có backend, chỉ cần thay đổi USE_EXTERNAL_API = true
 */
const NEWS_SERVICE_CONFIG = {
  // Toggle giữa mock data và external backend
  USE_EXTERNAL_API: false, // ← Set true khi có backend
  
  // External backend URL
  EXTERNAL_API_BASE_URL: process.env.NEXT_PUBLIC_BACKEND_API_URL || "https://api.iipvietnam.vn",
  
  // Internal Next.js API routes (fallback - hiện tại dùng Redux mock)
  INTERNAL_API_BASE_URL: "/api",
  
  // Timeout settings
  TIMEOUT_MS: 10000,
  
  // Debug mode
  DEBUG: process.env.NODE_ENV === "development",
}

/**
 * Get base URL based on configuration
 */
const getBaseUrl = (): string => {
  return NEWS_SERVICE_CONFIG.USE_EXTERNAL_API
    ? NEWS_SERVICE_CONFIG.EXTERNAL_API_BASE_URL
    : NEWS_SERVICE_CONFIG.INTERNAL_API_BASE_URL
}

/**
 * Log API calls for debugging
 */
const logApiCall = (endpoint: string, useExternal: boolean) => {
  if (NEWS_SERVICE_CONFIG.DEBUG) {
    console.log(
      `📰 [NewsService] ${endpoint}:`,
      useExternal ? "🌐 External API" : "📦 Mock Data (Redux)"
    )
  }
}

/**
 * Fetch with timeout
 */
const fetchWithTimeout = async (url: string, options: RequestInit = {}) => {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), NEWS_SERVICE_CONFIG.TIMEOUT_MS)

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    })
    clearTimeout(timeout)
    return response
  } catch (error) {
    clearTimeout(timeout)
    throw error
  }
}

// ============================================
// NEWS SERVICE API
// ============================================

/**
 * Fetch news list với filters
 */
export const fetchNews = async (params: NewsQueryParams = {}): Promise<PaginatedNewsResponse> => {
  const baseUrl = getBaseUrl()
  const useExternal = NEWS_SERVICE_CONFIG.USE_EXTERNAL_API
  
  // Build query string
  const queryParams = new URLSearchParams()
  if (params.page) queryParams.append("page", params.page.toString())
  if (params.pageSize) queryParams.append("pageSize", params.pageSize.toString())
  if (params.search) queryParams.append("search", params.search)
  if (params.category) queryParams.append("category", params.category)
  if (params.featured !== undefined) queryParams.append("featured", params.featured.toString())
  if (params.sortBy) queryParams.append("sortBy", params.sortBy)
  if (params.tags && params.tags.length > 0) {
    params.tags.forEach(tag => queryParams.append("tags", tag))
  }

  const endpoint = `${baseUrl}/news?${queryParams.toString()}`
  logApiCall(endpoint, useExternal)

  try {
    if (!useExternal) {
      // Fallback: Return mock data structure
      // Trong thực tế, Redux slice sẽ handle mock data
      throw new Error("Use Redux newsApiSlice for mock data")
    }

    const response = await fetchWithTimeout(endpoint)

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const data = await response.json()
    return data as PaginatedNewsResponse
  } catch (error) {
    console.error("❌ [NewsService] Error fetching news:", error)
    throw error
  }
}

/**
 * Fetch news detail by slug
 */
export const fetchNewsBySlug = async (slug: string): Promise<NewsDto | null> => {
  const baseUrl = getBaseUrl()
  const useExternal = NEWS_SERVICE_CONFIG.USE_EXTERNAL_API

  const endpoint = `${baseUrl}/news/${slug}`
  logApiCall(endpoint, useExternal)

  try {
    if (!useExternal) {
      throw new Error("Use Redux newsApiSlice for mock data")
    }

    const response = await fetchWithTimeout(endpoint)

    if (!response.ok) {
      if (response.status === 404) {
        return null
      }
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const data = await response.json()
    return data as NewsDto
  } catch (error) {
    console.error(`❌ [NewsService] Error fetching news ${slug}:`, error)
    throw error
  }
}

/**
 * Fetch featured news
 */
export const fetchFeaturedNews = async (limit: number = 5): Promise<NewsDto[]> => {
  const baseUrl = getBaseUrl()
  const useExternal = NEWS_SERVICE_CONFIG.USE_EXTERNAL_API

  const endpoint = `${baseUrl}/news/featured?limit=${limit}`
  logApiCall(endpoint, useExternal)

  try {
    if (!useExternal) {
      throw new Error("Use Redux newsApiSlice for mock data")
    }

    const response = await fetchWithTimeout(endpoint)

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const data = await response.json()
    return data as NewsDto[]
  } catch (error) {
    console.error("❌ [NewsService] Error fetching featured news:", error)
    throw error
  }
}

/**
 * Fetch news categories
 */
export const fetchNewsCategories = async (): Promise<NewsCategoryDto[]> => {
  const baseUrl = getBaseUrl()
  const useExternal = NEWS_SERVICE_CONFIG.USE_EXTERNAL_API

  const endpoint = `${baseUrl}/news/categories`
  logApiCall(endpoint, useExternal)

  try {
    if (!useExternal) {
      throw new Error("Use Redux newsApiSlice for mock data")
    }

    const response = await fetchWithTimeout(endpoint)

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const data = await response.json()
    return data as NewsCategoryDto[]
  } catch (error) {
    console.error("❌ [NewsService] Error fetching categories:", error)
    throw error
  }
}

/**
 * Increment news view count
 */
export const incrementNewsView = async (newsId: string): Promise<void> => {
  const baseUrl = getBaseUrl()
  const useExternal = NEWS_SERVICE_CONFIG.USE_EXTERNAL_API

  const endpoint = `${baseUrl}/news/${newsId}/view`
  logApiCall(endpoint, useExternal)

  try {
    if (!useExternal) {
      // Mock: Do nothing
      return
    }

    const response = await fetchWithTimeout(endpoint, {
      method: "POST",
    })

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }
  } catch (error) {
    console.error(`❌ [NewsService] Error incrementing view for ${newsId}:`, error)
    // Don't throw - view count is not critical
  }
}

/**
 * Like/Unlike news
 */
export const toggleNewsLike = async (newsId: string): Promise<{ liked: boolean; likes: number }> => {
  const baseUrl = getBaseUrl()
  const useExternal = NEWS_SERVICE_CONFIG.USE_EXTERNAL_API

  const endpoint = `${baseUrl}/news/${newsId}/like`
  logApiCall(endpoint, useExternal)

  try {
    if (!useExternal) {
      throw new Error("Use Redux newsApiSlice for mock data")
    }

    const response = await fetchWithTimeout(endpoint, {
      method: "POST",
    })

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const data = await response.json()
    return data as { liked: boolean; likes: number }
  } catch (error) {
    console.error(`❌ [NewsService] Error toggling like for ${newsId}:`, error)
    throw error
  }
}

// ============================================
// EXPORT CONFIG (for debugging)
// ============================================
export const getNewsServiceConfig = () => NEWS_SERVICE_CONFIG
