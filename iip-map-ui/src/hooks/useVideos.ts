// ============================================
// USE VIDEOS HOOK
// ============================================

import { useState, useEffect, useCallback } from "react"
import { VideoDto, VideoQueryParams } from "@/types/video.api.types"
import { 
  fetchVideos, 
  fetchVideoById, 
  fetchFeaturedVideos, 
  fetchUserVideos,
  toggleVideoLike,
  incrementVideoView
} from "@/services/videoService"

/**
 * Hook options for fetching videos list
 */
interface UseVideosOptions extends VideoQueryParams {
  enabled?: boolean // Auto-fetch on mount
}

/**
 * Hook result for videos list
 */
interface UseVideosResult {
  videos: VideoDto[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
  isLoading: boolean
  error: string | null
  refetch: () => void
}

/**
 * Custom hook for fetching videos list
 * 
 * @example
 * ```tsx
 * const { videos, isLoading } = useVideos({
 *   featured: true,
 *   top: 20
 * })
 * ```
 */
export function useVideos(options: UseVideosOptions = {}): UseVideosResult {
  const {
    top = 20,
    skip = 0,
    search,
    tags,
    userId,
    featured,
    enabled = true,
  } = options

  const [videos, setVideos] = useState<VideoDto[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(top)
  const [hasMore, setHasMore] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchVideosData = useCallback(async () => {
    if (!enabled) return

    setIsLoading(true)
    setError(null)

    try {
      const params: VideoQueryParams = {
        top,
        skip,
        search,
        tags,
        userId,
        featured,
      }

      const data = await fetchVideos(params)
      
      setVideos(data.data)
      setTotal(data.total)
      setPage(data.page)
      setPageSize(data.pageSize)
      setHasMore(data.hasMore)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch videos")
      console.error("Error in useVideos:", err)
    } finally {
      setIsLoading(false)
    }
  }, [top, skip, search, tags, userId, featured, enabled])

  useEffect(() => {
    fetchVideosData()
  }, [fetchVideosData])

  return {
    videos,
    total,
    page,
    pageSize,
    hasMore,
    isLoading,
    error,
    refetch: fetchVideosData,
  }
}

/**
 * Hook for fetching single video by ID
 * 
 * @example
 * ```tsx
 * const { video, isLoading, incrementView } = useVideoDetail("video-id-123")
 * ```
 */
export function useVideoDetail(videoId: string | null) {
  const [video, setVideo] = useState<VideoDto | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!videoId) {
      setVideo(null)
      return
    }

    const fetchVideoDetail = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const data = await fetchVideoById(videoId)
        setVideo(data)
        
        // Auto-increment view count
        if (data) {
          incrementVideoView(videoId).catch(console.error)
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch video")
        console.error("Error in useVideoDetail:", err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchVideoDetail()
  }, [videoId])

  const incrementView = useCallback(async () => {
    if (!videoId) return
    try {
      await incrementVideoView(videoId)
      if (video) {
        setVideo({ ...video, views: video.views + 1 })
      }
    } catch (err) {
      console.error("Error incrementing view:", err)
    }
  }, [videoId, video])

  return { video, isLoading, error, incrementView }
}

/**
 * Hook for fetching featured videos
 * 
 * @example
 * ```tsx
 * const { videos, isLoading } = useFeaturedVideos(10)
 * ```
 */
export function useFeaturedVideos(limit: number = 10) {
  const [videos, setVideos] = useState<VideoDto[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchFeatured = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const data = await fetchFeaturedVideos(limit)
        setVideos(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch featured videos")
        console.error("Error in useFeaturedVideos:", err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchFeatured()
  }, [limit])

  return { videos, isLoading, error }
}

/**
 * Hook for fetching user's videos
 * 
 * @example
 * ```tsx
 * const { videos, isLoading } = useUserVideos("user-id-123")
 * ```
 */
export function useUserVideos(userId: string | null, limit: number = 20) {
  const [videos, setVideos] = useState<VideoDto[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!userId) {
      setVideos([])
      return
    }

    const fetchUserVids = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const data = await fetchUserVideos(userId, limit)
        setVideos(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch user videos")
        console.error("Error in useUserVideos:", err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchUserVids()
  }, [userId, limit])

  return { videos, isLoading, error }
}

/**
 * Hook for video like functionality
 * 
 * @example
 * ```tsx
 * const { liked, likes, toggleLike, isLoading } = useVideoLike("video-id-123", false, 100)
 * ```
 */
export function useVideoLike(videoId: string, initialLiked: boolean = false, initialLikes: number = 0) {
  const [liked, setLiked] = useState(initialLiked)
  const [likes, setLikes] = useState(initialLikes)
  const [isLoading, setIsLoading] = useState(false)

  const toggleLike = useCallback(async () => {
    setIsLoading(true)
    try {
      const result = await toggleVideoLike(videoId)
      setLiked(result.liked)
      setLikes(result.likes)
    } catch (err) {
      console.error("Error toggling like:", err)
      // Revert optimistic update on error
    } finally {
      setIsLoading(false)
    }
  }, [videoId])

  return { liked, likes, toggleLike, isLoading }
}
