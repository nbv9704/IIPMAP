"use client"

import { useEffect, useState, useRef } from "react"
import { usePathname, useSearchParams } from "next/navigation"
import NavigationLoadingOverlay from "./NavigationLoadingOverlay"
import { NAVIGATION_TIMEOUT_MS } from "@/constants/navigationConstants"

/**
 * Component theo dõi navigation events và hiển thị loading spinner
 * Tự động bắt tất cả các navigation trong app
 */
const NavigationProgress = () => {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [isNavigating, setIsNavigating] = useState(false)
  const currentPathRef = useRef(pathname)

  useEffect(() => {
    // Khi pathname hoặc searchParams thay đổi, tắt loading
    setIsNavigating(false)
    currentPathRef.current = pathname
  }, [pathname, searchParams])

  useEffect(() => {
    // Lắng nghe click events trên toàn bộ document
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      
      // Tìm thẻ <a> gần nhất (có thể click vào child element)
      const link = target.closest('a')
      
      if (link) {
        const href = link.getAttribute('href')
        
        // Chỉ hiển thị loading cho internal links
        if (href && href.startsWith('/') && !href.startsWith('/#')) {
          // Lấy pathname từ href (bỏ query string và hash)
          const targetPath = href.split('?')[0].split('#')[0]
          const currentPath = currentPathRef.current
          
          // Chỉ hiển thị loading nếu đang chuyển sang trang khác
          if (targetPath !== currentPath) {
            setIsNavigating(true)
            
            // Timeout để tránh loading vĩnh viễn nếu navigation bị lỗi
            setTimeout(() => {
              setIsNavigating(false)
            }, NAVIGATION_TIMEOUT_MS)
          }
        }
      }
    }

    document.addEventListener('click', handleClick, true)
    
    return () => {
      document.removeEventListener('click', handleClick, true)
    }
  }, [])

  return <NavigationLoadingOverlay isLoading={isNavigating} text="Đang tải..." />
}

export default NavigationProgress
