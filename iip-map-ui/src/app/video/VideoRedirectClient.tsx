"use client"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import LoadingSpinner from "@/components/common/LoadingSpinner"

const VideoRedirectClient = () => {
  const router = useRouter()

  useEffect(() => {
    router.replace("/video/explore")
  }, [router])

  return (
    <div className="redirect-loading">
      <LoadingSpinner />
    </div>
  )
}

export default VideoRedirectClient
