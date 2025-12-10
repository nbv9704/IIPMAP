// ============================================
// PROTECTED ROUTE COMPONENT
// ============================================

"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/AuthContext"

/**
 * Protected Route Props
 */
interface ProtectedRouteProps {
  children: React.ReactNode
  redirectTo?: string
  requireAuth?: boolean
}

/**
 * Protected Route Component
 * Wraps components that require authentication
 * 
 * @example
 * ```tsx
 * // In a page component
 * <ProtectedRoute>
 *   <UserProfilePage />
 * </ProtectedRoute>
 * 
 * // With custom redirect
 * <ProtectedRoute redirectTo="/login">
 *   <AdminPanel />
 * </ProtectedRoute>
 * ```
 */
export function ProtectedRoute({ 
  children, 
  redirectTo = "/", 
  requireAuth = true 
}: ProtectedRouteProps) {
  const { isAuthenticated, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && requireAuth && !isAuthenticated) {
      router.push(redirectTo)
    }
  }, [isAuthenticated, isLoading, requireAuth, redirectTo, router])

  // Show loading state while checking auth
  if (isLoading) {
    return (
      <div className="protected-route-loading">
        <div className="spinner"></div>
        <p>Đang kiểm tra xác thực...</p>
      </div>
    )
  }

  // If not authenticated and auth is required, don't render children
  if (requireAuth && !isAuthenticated) {
    return null
  }

  return <>{children}</>
}

/**
 * Higher-order component for protecting pages
 * 
 * @example
 * ```tsx
 * const ProtectedProfilePage = withAuth(ProfilePage)
 * 
 * export default function Page() {
 *   return <ProtectedProfilePage />
 * }
 * ```
 */
export function withAuth<P extends object>(
  Component: React.ComponentType<P>,
  redirectTo: string = "/"
) {
  return function ProtectedComponent(props: P) {
    return (
      <ProtectedRoute redirectTo={redirectTo}>
        <Component {...props} />
      </ProtectedRoute>
    )
  }
}
