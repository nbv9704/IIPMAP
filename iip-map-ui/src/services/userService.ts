// ============================================
// USER SERVICE - API Abstraction Layer
// ============================================

import { UserDto } from "@/types/video.api.types"

/**
 * User Service Configuration
 * Khi có backend, chỉ cần thay đổi USE_EXTERNAL_API = true
 */
const USER_SERVICE_CONFIG = {
  // Toggle giữa mock data và external backend
  USE_EXTERNAL_API: false, // ← Set true khi có backend
  
  // External backend URL
  EXTERNAL_API_BASE_URL: process.env.NEXT_PUBLIC_BACKEND_API_URL || "https://api.iipvietnam.vn",
  
  // Internal Next.js API routes (fallback)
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
  return USER_SERVICE_CONFIG.USE_EXTERNAL_API
    ? USER_SERVICE_CONFIG.EXTERNAL_API_BASE_URL
    : USER_SERVICE_CONFIG.INTERNAL_API_BASE_URL
}

/**
 * Log API calls for debugging
 */
const logApiCall = (endpoint: string, useExternal: boolean) => {
  if (USER_SERVICE_CONFIG.DEBUG) {
    console.log(
      `👤 [UserService] ${endpoint}:`,
      useExternal ? "🌐 External API" : "📦 Mock Data"
    )
  }
}

/**
 * Fetch with timeout
 */
const fetchWithTimeout = async (url: string, options: RequestInit = {}) => {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), USER_SERVICE_CONFIG.TIMEOUT_MS)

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
// AUTHENTICATION API
// ============================================

export interface RegisterData {
  username: string
  email: string
  password: string
  displayName: string
}

export interface LoginData {
  email: string
  password: string
}

export interface AuthResponse {
  user: UserDto
  token: string
  refreshToken?: string
}

/**
 * Register new user
 */
export const register = async (data: RegisterData): Promise<AuthResponse> => {
  const baseUrl = getBaseUrl()
  const useExternal = USER_SERVICE_CONFIG.USE_EXTERNAL_API

  const endpoint = `${baseUrl}/auth/register`
  logApiCall(endpoint, useExternal)

  try {
    if (!useExternal) {
      throw new Error("Authentication requires backend API")
    }

    const response = await fetchWithTimeout(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || `HTTP ${response.status}`)
    }

    const result = await response.json()
    
    // Store token in localStorage
    if (result.token) {
      localStorage.setItem("auth_token", result.token)
      if (result.refreshToken) {
        localStorage.setItem("refresh_token", result.refreshToken)
      }
    }

    return result as AuthResponse
  } catch (error) {
    console.error("❌ [UserService] Error registering user:", error)
    throw error
  }
}

/**
 * Login user
 */
export const login = async (data: LoginData): Promise<AuthResponse> => {
  const baseUrl = getBaseUrl()
  const useExternal = USER_SERVICE_CONFIG.USE_EXTERNAL_API

  const endpoint = `${baseUrl}/auth/login`
  logApiCall(endpoint, useExternal)

  try {
    if (!useExternal) {
      throw new Error("Authentication requires backend API")
    }

    const response = await fetchWithTimeout(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || `HTTP ${response.status}`)
    }

    const result = await response.json()
    
    // Store token in localStorage
    if (result.token) {
      localStorage.setItem("auth_token", result.token)
      if (result.refreshToken) {
        localStorage.setItem("refresh_token", result.refreshToken)
      }
    }

    return result as AuthResponse
  } catch (error) {
    console.error("❌ [UserService] Error logging in:", error)
    throw error
  }
}

/**
 * Logout user
 */
export const logout = async (): Promise<void> => {
  const baseUrl = getBaseUrl()
  const useExternal = USER_SERVICE_CONFIG.USE_EXTERNAL_API

  const endpoint = `${baseUrl}/auth/logout`
  logApiCall(endpoint, useExternal)

  try {
    // Clear tokens from localStorage
    localStorage.removeItem("auth_token")
    localStorage.removeItem("refresh_token")

    if (!useExternal) {
      return
    }

    const token = getAuthToken()
    if (!token) return

    await fetchWithTimeout(endpoint, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
      },
    })
  } catch (error) {
    console.error("❌ [UserService] Error logging out:", error)
    // Don't throw - logout should always succeed locally
  }
}

/**
 * Get current auth token
 */
export const getAuthToken = (): string | null => {
  if (typeof window === "undefined") return null
  return localStorage.getItem("auth_token")
}

/**
 * Check if user is authenticated
 */
export const isAuthenticated = (): boolean => {
  return !!getAuthToken()
}

// ============================================
// USER PROFILE API
// ============================================

/**
 * Fetch user profile by ID
 */
export const fetchUserProfile = async (userId: string): Promise<UserDto | null> => {
  const baseUrl = getBaseUrl()
  const useExternal = USER_SERVICE_CONFIG.USE_EXTERNAL_API

  const endpoint = `${baseUrl}/users/${userId}`
  logApiCall(endpoint, useExternal)

  try {
    if (!useExternal) {
      throw new Error("User profile requires backend API")
    }

    const response = await fetchWithTimeout(endpoint)

    if (!response.ok) {
      if (response.status === 404) {
        return null
      }
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const data = await response.json()
    return data as UserDto
  } catch (error) {
    console.error(`❌ [UserService] Error fetching user ${userId}:`, error)
    throw error
  }
}

/**
 * Update user profile
 */
export const updateUserProfile = async (userId: string, updates: Partial<UserDto>): Promise<UserDto> => {
  const baseUrl = getBaseUrl()
  const useExternal = USER_SERVICE_CONFIG.USE_EXTERNAL_API

  const endpoint = `${baseUrl}/users/${userId}`
  logApiCall(endpoint, useExternal)

  try {
    if (!useExternal) {
      throw new Error("User profile update requires backend API")
    }

    const token = getAuthToken()
    if (!token) {
      throw new Error("Not authenticated")
    }

    const response = await fetchWithTimeout(endpoint, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify(updates),
    })

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const data = await response.json()
    return data as UserDto
  } catch (error) {
    console.error(`❌ [UserService] Error updating user ${userId}:`, error)
    throw error
  }
}

// ============================================
// FOLLOW API
// ============================================

/**
 * Follow/Unfollow user
 */
export const toggleFollow = async (userId: string): Promise<{ following: boolean }> => {
  const baseUrl = getBaseUrl()
  const useExternal = USER_SERVICE_CONFIG.USE_EXTERNAL_API

  const endpoint = `${baseUrl}/users/${userId}/follow`
  logApiCall(endpoint, useExternal)

  try {
    if (!useExternal) {
      throw new Error("Follow feature requires backend API")
    }

    const token = getAuthToken()
    if (!token) {
      throw new Error("Not authenticated")
    }

    const response = await fetchWithTimeout(endpoint, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const data = await response.json()
    return data as { following: boolean }
  } catch (error) {
    console.error(`❌ [UserService] Error toggling follow for ${userId}:`, error)
    throw error
  }
}

/**
 * Fetch user's followers
 */
export const fetchFollowers = async (userId: string): Promise<UserDto[]> => {
  const baseUrl = getBaseUrl()
  const useExternal = USER_SERVICE_CONFIG.USE_EXTERNAL_API

  const endpoint = `${baseUrl}/users/${userId}/followers`
  logApiCall(endpoint, useExternal)

  try {
    if (!useExternal) {
      throw new Error("Followers list requires backend API")
    }

    const response = await fetchWithTimeout(endpoint)

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const data = await response.json()
    return data as UserDto[]
  } catch (error) {
    console.error(`❌ [UserService] Error fetching followers for ${userId}:`, error)
    throw error
  }
}

/**
 * Fetch user's following
 */
export const fetchFollowing = async (userId: string): Promise<UserDto[]> => {
  const baseUrl = getBaseUrl()
  const useExternal = USER_SERVICE_CONFIG.USE_EXTERNAL_API

  const endpoint = `${baseUrl}/users/${userId}/following`
  logApiCall(endpoint, useExternal)

  try {
    if (!useExternal) {
      throw new Error("Following list requires backend API")
    }

    const response = await fetchWithTimeout(endpoint)

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const data = await response.json()
    return data as UserDto[]
  } catch (error) {
    console.error(`❌ [UserService] Error fetching following for ${userId}:`, error)
    throw error
  }
}

// ============================================
// EXPORT CONFIG (for debugging)
// ============================================
export const getUserServiceConfig = () => USER_SERVICE_CONFIG
