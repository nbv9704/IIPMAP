"use client"

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"

/**
 * Hook để xử lý navigation với loading spinner
 * Thay thế window.location.href và router.push thông thường
 */
export const useNavigationWithLoading = () => {
  const router = useRouter()
  const [isNavigating, setIsNavigating] = useState(false)

  const navigateTo = useCallback((path: string) => {
    setIsNavigating(true)
    router.push(path)
  }, [router])

  const navigateToExternal = useCallback((url: string) => {
    setIsNavigating(true)
    window.location.href = url
  }, [])

  return {
    isNavigating,
    navigateTo,
    navigateToExternal,
    setIsNavigating
  }
}
