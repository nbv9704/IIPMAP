import { VideoCardItemProps } from "@/components/video/VideoCardItem"

const STORAGE_KEY = "iipmap-saved-videos"

/**
 * Read saved videos from localStorage
 * @returns Array of saved videos, empty array if none or error
 */
export const readSavedVideos = (): VideoCardItemProps[] => {
  if (typeof window === "undefined") return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw) as VideoCardItemProps[]
  } catch {
    return []
  }
}

/**
 * Write saved videos to localStorage
 * @param videos - Array of videos to save
 */
export const writeSavedVideos = (videos: VideoCardItemProps[]) => {
  if (typeof window === "undefined") return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(videos))
}

/**
 * Add a video to saved list
 * @param video - Video to add
 * @returns Updated array of saved videos
 */
export const addSavedVideo = (video: VideoCardItemProps) => {
  const stored = readSavedVideos()
  const exists = stored.find((item) => item.id === video.id)
  if (exists) return stored
  const next = [...stored, video]
  writeSavedVideos(next)
  return next
}

/**
 * Remove a video from saved list
 * @param videoId - ID of video to remove
 * @returns Updated array of saved videos
 */
export const removeSavedVideo = (videoId: number) => {
  const stored = readSavedVideos()
  const next = stored.filter((item) => item.id !== videoId)
  writeSavedVideos(next)
  return next
}
