"use client"

import LoadingSpinner from "./LoadingSpinner"

interface NavigationLoadingOverlayProps {
  isLoading: boolean
  text?: string
}

/**
 * Overlay hiển thị loading spinner khi đang chuyển trang
 */
const NavigationLoadingOverlay = ({ 
  isLoading, 
  text = "Đang tải..." 
}: NavigationLoadingOverlayProps) => {
  if (!isLoading) return null

  return (
    <div className="navigation-loading-overlay">
      <LoadingSpinner text={text} />
    </div>
  )
}

export default NavigationLoadingOverlay
