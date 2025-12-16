"use client"

// ============================================
// IMPORTS
// ============================================
import { useEffect } from "react"
import dynamic from "next/dynamic"
import Wrapper from "@/layouts/Wrapper"
import VideoSidebar from "@/components/video/VideoSidebar"
import ExploreSearchBar from "@/components/video/ExploreSearchBar"
import { useLanguage } from "@/hooks/useLanguage"
import { getTranslation } from "@/utils/translations"
import "@/styles/video.scss"

// ============================================
// DYNAMIC IMPORTS (Code Splitting)
// ============================================
import LoadingSpinner from "@/components/common/LoadingSpinner"

const ExploreView = dynamic(() => import("@/components/video/views/ExploreView"), {
  loading: () => <LoadingSpinner />
})
const SavedVideosView = dynamic(() => import("@/components/video/views/SavedVideosView"), {
  loading: () => <LoadingSpinner />
})
const FollowingView = dynamic(() => import("@/components/video/views/FollowingView"), {
  loading: () => <LoadingSpinner />
})
const NotificationsView = dynamic(() => import("@/components/video/views/NotificationsView"), {
  loading: () => <LoadingSpinner />
})
const ProfileView = dynamic(() => import("@/components/video/views/ProfileView"), {
  loading: () => <LoadingSpinner />
})
const MessagesView = dynamic(() => import("@/components/video/views/MessagesView"), {
  loading: () => <LoadingSpinner />
})

// ============================================
// TYPES
// ============================================
interface VideoPageContentProps {
  section?: string
  userId?: string
}

const DEFAULT_SECTION = "explore"

// ============================================
// COMPONENT
// ============================================
const VideoPageContent = ({ section = DEFAULT_SECTION, userId }: VideoPageContentProps) => {
  const { currentLang } = useLanguage()

  useEffect(() => {
    document.title = `${getTranslation(currentLang, "pageTitle.video")} - ${getTranslation(
      currentLang,
      "pageTitle.siteName"
    )}`
  }, [currentLang])

  const renderView = () => {
    switch (section) {
      case "saved":
        return <SavedVideosView section={section} />
      case "profile":
        return <ProfileView section={section} isOwnProfile={true} />
      case "notifications":
        return <NotificationsView />
      case "messages":
        return <MessagesView />
      case "following":
        return <FollowingView section={section} />
      case "explore":
      default:
        return <ExploreView section={section} />
    }
  }

  return (
    <Wrapper>
      <section className="video-page">
        <div className="video-page-container">
          <div className="video-sidebar-wrapper">
            <VideoSidebar activeSlug={section} />
          </div>

          <div className="video-main-column">
            {section === "explore" && <ExploreSearchBar />}
            {renderView()}
          </div>
        </div>
      </section>
    </Wrapper>
  )
}

export default VideoPageContent
