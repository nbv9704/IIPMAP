// ============================================
// VIDEO SERVICE - API Abstraction Layer
// ============================================

import { VideoDto, UserDto, CommentDto, VideoQueryParams, PaginatedResponse } from "@/types/video.api.types"

/**
 * Video Service Configuration
 * Khi có backend, chỉ cần thay đổi USE_EXTERNAL_API = true
 */
const VIDEO_SERVICE_CONFIG = {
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
  return VIDEO_SERVICE_CONFIG.USE_EXTERNAL_API
    ? VIDEO_SERVICE_CONFIG.EXTERNAL_API_BASE_URL
    : VIDEO_SERVICE_CONFIG.INTERNAL_API_BASE_URL
}

/**
 * Log API calls for debugging
 */
const logApiCall = (endpoint: string, useExternal: boolean) => {
  if (VIDEO_SERVICE_CONFIG.DEBUG) {
    console.log(
      `🎬 [VideoService] ${endpoint}:`,
      useExternal ? "🌐 External API" : "📦 Mock Data (Redux)"
    )
  }
}

/**
 * Fetch with timeout
 */
const fetchWithTimeout = async (url: string, options: RequestInit = {}) => {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), VIDEO_SERVICE_CONFIG.TIMEOUT_MS)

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
// VIDEO SERVICE API
// ============================================

/**
 * Fetch videos list với filters
 */
export const fetchVideos = async (params: VideoQueryParams = {}): Promise<PaginatedResponse<VideoDto>> => {
  const baseUrl = getBaseUrl()
  const useExternal = VIDEO_SERVICE_CONFIG.USE_EXTERNAL_API
  
  // Build query string
  const queryParams = new URLSearchParams()
  if (params.top) queryParams.append("top", params.top.toString())
  if (params.skip) queryParams.append("skip", params.skip.toString())
  if (params.search) queryParams.append("search", params.search)
  if (params.userId) queryParams.append("userId", params.userId)
  if (params.featured !== undefined) queryParams.append("featured", params.featured.toString())
  if (params.tags && params.tags.length > 0) {
    params.tags.forEach(tag => queryParams.append("tags", tag))
  }

  const endpoint = `${baseUrl}/videos?${queryParams.toString()}`
  logApiCall(endpoint, useExternal)

  try {
    if (!useExternal) {
      throw new Error("Use Redux videoApiSlice for mock data")
    }

    const response = await fetchWithTimeout(endpoint)

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const data = await response.json()
    return data as PaginatedResponse<VideoDto>
  } catch (error) {
    console.error("❌ [VideoService] Error fetching videos:", error)
    throw error
  }
}

/**
 * Fetch video detail by ID
 */
export const fetchVideoById = async (videoId: string): Promise<VideoDto | null> => {
  const baseUrl = getBaseUrl()
  const useExternal = VIDEO_SERVICE_CONFIG.USE_EXTERNAL_API

  const endpoint = `${baseUrl}/videos/${videoId}`
  logApiCall(endpoint, useExternal)

  try {
    if (!useExternal) {
      throw new Error("Use Redux videoApiSlice for mock data")
    }

    const response = await fetchWithTimeout(endpoint)

    if (!response.ok) {
      if (response.status === 404) {
        return null
      }
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const data = await response.json()
    return data as VideoDto
  } catch (error) {
    console.error(`❌ [VideoService] Error fetching video ${videoId}:`, error)
    throw error
  }
}

/**
 * Fetch featured videos
 */
export const fetchFeaturedVideos = async (limit: number = 10): Promise<VideoDto[]> => {
  const baseUrl = getBaseUrl()
  const useExternal = VIDEO_SERVICE_CONFIG.USE_EXTERNAL_API

  const endpoint = `${baseUrl}/videos/featured?limit=${limit}`
  logApiCall(endpoint, useExternal)

  try {
    if (!useExternal) {
      throw new Error("Use Redux videoApiSlice for mock data")
    }

    const response = await fetchWithTimeout(endpoint)

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const data = await response.json()
    return data as VideoDto[]
  } catch (error) {
    console.error("❌ [VideoService] Error fetching featured videos:", error)
    throw error
  }
}

/**
 * Fetch user's videos
 */
export const fetchUserVideos = async (userId: string, limit: number = 20): Promise<VideoDto[]> => {
  const baseUrl = getBaseUrl()
  const useExternal = VIDEO_SERVICE_CONFIG.USE_EXTERNAL_API

  const endpoint = `${baseUrl}/videos/user/${userId}?limit=${limit}`
  logApiCall(endpoint, useExternal)

  try {
    if (!useExternal) {
      throw new Error("Use Redux videoApiSlice for mock data")
    }

    const response = await fetchWithTimeout(endpoint)

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const data = await response.json()
    return data as VideoDto[]
  } catch (error) {
    console.error(`❌ [VideoService] Error fetching videos for user ${userId}:`, error)
    throw error
  }
}

/**
 * Upload video
 */
export const uploadVideo = async (videoData: FormData): Promise<VideoDto> => {
  const baseUrl = getBaseUrl()
  const useExternal = VIDEO_SERVICE_CONFIG.USE_EXTERNAL_API

  const endpoint = `${baseUrl}/videos`
  logApiCall(endpoint, useExternal)

  try {
    if (!useExternal) {
      throw new Error("Video upload requires backend API")
    }

    const response = await fetchWithTimeout(endpoint, {
      method: "POST",
      body: videoData,
      // Don't set Content-Type header - browser will set it with boundary for FormData
    })

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const data = await response.json()
    return data as VideoDto
  } catch (error) {
    console.error("❌ [VideoService] Error uploading video:", error)
    throw error
  }
}

/**
 * Like/Unlike video
 */
export const toggleVideoLike = async (videoId: string): Promise<{ liked: boolean; likes: number }> => {
  const baseUrl = getBaseUrl()
  const useExternal = VIDEO_SERVICE_CONFIG.USE_EXTERNAL_API

  const endpoint = `${baseUrl}/videos/${videoId}/like`
  logApiCall(endpoint, useExternal)

  try {
    if (!useExternal) {
      throw new Error("Use Redux videoApiSlice for mock data")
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
    console.error(`❌ [VideoService] Error toggling like for ${videoId}:`, error)
    throw error
  }
}

/**
 * Increment video view count
 */
export const incrementVideoView = async (videoId: string): Promise<void> => {
  const baseUrl = getBaseUrl()
  const useExternal = VIDEO_SERVICE_CONFIG.USE_EXTERNAL_API

  const endpoint = `${baseUrl}/videos/${videoId}/view`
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
    console.error(`❌ [VideoService] Error incrementing view for ${videoId}:`, error)
    // Don't throw - view count is not critical
  }
}

/**
 * Fetch video comments
 */
export const fetchVideoComments = async (videoId: string): Promise<CommentDto[]> => {
  const baseUrl = getBaseUrl()
  const useExternal = VIDEO_SERVICE_CONFIG.USE_EXTERNAL_API

  const endpoint = `${baseUrl}/videos/${videoId}/comments`
  logApiCall(endpoint, useExternal)

  try {
    if (!useExternal) {
      throw new Error("Use Redux videoApiSlice for mock data")
    }

    const response = await fetchWithTimeout(endpoint)

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const data = await response.json()
    return data as CommentDto[]
  } catch (error) {
    console.error(`❌ [VideoService] Error fetching comments for ${videoId}:`, error)
    throw error
  }
}

/**
 * Post comment on video
 */
export const postVideoComment = async (videoId: string, content: string): Promise<CommentDto> => {
  const baseUrl = getBaseUrl()
  const useExternal = VIDEO_SERVICE_CONFIG.USE_EXTERNAL_API

  const endpoint = `${baseUrl}/videos/${videoId}/comment`
  logApiCall(endpoint, useExternal)

  try {
    if (!useExternal) {
      throw new Error("Use Redux videoApiSlice for mock data")
    }

    const response = await fetchWithTimeout(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ content }),
    })

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const data = await response.json()
    return data as CommentDto
  } catch (error) {
    console.error(`❌ [VideoService] Error posting comment on ${videoId}:`, error)
    throw error
  }
}

/**
 * Share video
 */
export const shareVideo = async (videoId: string): Promise<void> => {
  const baseUrl = getBaseUrl()
  const useExternal = VIDEO_SERVICE_CONFIG.USE_EXTERNAL_API

  const endpoint = `${baseUrl}/videos/${videoId}/share`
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
    console.error(`❌ [VideoService] Error sharing video ${videoId}:`, error)
    // Don't throw - share count is not critical
  }
}

// ============================================
// EXPORT CONFIG (for debugging)
// ============================================
export const getVideoServiceConfig = () => VIDEO_SERVICE_CONFIG
