// ============================================
// AUTH CONTEXT
// ============================================

"use client"

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react"
import { UserDto } from "@/types/video.api.types"
import { 
  login as loginService, 
  register as registerService, 
  logout as logoutService,
  isAuthenticated as checkAuth,
  getAuthToken,
  fetchUserProfile,
  LoginData,
  RegisterData
} from "@/services/userService"

/**
 * Auth Context State
 */
interface AuthContextState {
  user: UserDto | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  login: (data: LoginData) => Promise<void>
  register: (data: RegisterData) => Promise<void>
  logout: () => Promise<void>
  refreshUser: () => Promise<void>
  clearError: () => void
}

/**
 * Auth Context
 */
const AuthContext = createContext<AuthContextState | undefined>(undefined)

/**
 * Auth Provider Props
 */
interface AuthProviderProps {
  children: ReactNode
}

/**
 * Auth Provider Component
 * Wrap your app with this to provide authentication state
 * 
 * @example
 * ```tsx
 * <AuthProvider>
 *   <App />
 * </AuthProvider>
 * ```
 */
export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<UserDto | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  /**
   * Initialize auth state from localStorage
   */
  useEffect(() => {
    const initAuth = async () => {
      try {
        const storedToken = getAuthToken()
        
        if (storedToken && checkAuth()) {
          setToken(storedToken)
          // TODO: Decode JWT to get user ID, then fetch user profile
          // For now, we'll need to fetch current user from backend
          // const userId = decodeJWT(storedToken).userId
          // const userData = await fetchUserProfile(userId)
          // setUser(userData)
        }
      } catch (err) {
        console.error("Error initializing auth:", err)
        setToken(null)
        setUser(null)
      } finally {
        setIsLoading(false)
      }
    }

    initAuth()
  }, [])

  /**
   * Login function
   */
  const login = useCallback(async (data: LoginData) => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await loginService(data)
      setToken(response.token)
      setUser(response.user)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Login failed"
      setError(errorMessage)
      throw err
    } finally {
      setIsLoading(false)
    }
  }, [])

  /**
   * Register function
   */
  const register = useCallback(async (data: RegisterData) => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await registerService(data)
      setToken(response.token)
      setUser(response.user)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Registration failed"
      setError(errorMessage)
      throw err
    } finally {
      setIsLoading(false)
    }
  }, [])

  /**
   * Logout function
   */
  const logout = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      await logoutService()
      setToken(null)
      setUser(null)
    } catch (err) {
      console.error("Error during logout:", err)
      // Still clear local state even if API call fails
      setToken(null)
      setUser(null)
    } finally {
      setIsLoading(false)
    }
  }, [])

  /**
   * Refresh user data
   */
  const refreshUser = useCallback(async () => {
    if (!user?.id) return

    setIsLoading(true)
    try {
      const userData = await fetchUserProfile(user.id)
      if (userData) {
        setUser(userData)
      }
    } catch (err) {
      console.error("Error refreshing user:", err)
    } finally {
      setIsLoading(false)
    }
  }, [user?.id])

  /**
   * Clear error
   */
  const clearError = useCallback(() => {
    setError(null)
  }, [])

  const value: AuthContextState = {
    user,
    token,
    isAuthenticated: !!token && !!user,
    isLoading,
    error,
    login,
    register,
    logout,
    refreshUser,
    clearError,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

/**
 * useAuth Hook
 * Access authentication state and functions
 * 
 * @example
 * ```tsx
 * const { user, isAuthenticated, login, logout } = useAuth()
 * 
 * if (!isAuthenticated) {
 *   return <LoginForm onSubmit={login} />
 * }
 * 
 * return <div>Welcome {user.displayName}</div>
 * ```
 */
export function useAuth() {
  const context = useContext(AuthContext)
  
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  
  return context
}
