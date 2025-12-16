// ============================================
// ZONE SERVICE - API Abstraction Layer
// ============================================

import { Zone, ZonesApiResponse, ZoneDetailApiResponse } from "@/types/zone.types"

/**
 * Zone Service Configuration
 * Khi có backend, chỉ cần thay đổi USE_EXTERNAL_API = true
 * và cập nhật EXTERNAL_API_BASE_URL
 */
const ZONE_SERVICE_CONFIG = {
  // Toggle giữa mock data (Next.js API routes) và external backend
  USE_EXTERNAL_API: false, // ← Set true khi có backend
  
  // External backend URL (khi USE_EXTERNAL_API = true)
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
  return ZONE_SERVICE_CONFIG.USE_EXTERNAL_API
    ? ZONE_SERVICE_CONFIG.EXTERNAL_API_BASE_URL
    : ZONE_SERVICE_CONFIG.INTERNAL_API_BASE_URL
}

/**
 * Log API calls for debugging
 */
const logApiCall = (endpoint: string, useExternal: boolean) => {
  if (ZONE_SERVICE_CONFIG.DEBUG) {
    console.log(
      `🏭 [ZoneService] ${endpoint}:`,
      useExternal ? "🌐 External API" : "📦 Internal API (Mock)"
    )
  }
}

/**
 * Fetch with timeout
 */
const fetchWithTimeout = async (url: string, options: RequestInit = {}) => {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), ZONE_SERVICE_CONFIG.TIMEOUT_MS)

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
// ZONE SERVICE API
// ============================================

export interface FetchZonesParams {
  province?: string
  kind?: "KCN" | "CCN" | "ALL"
  keyword?: string
  sortBy?: "name" | "price" | "area" | "occupancy"
  order?: "asc" | "desc"
  page?: number
  limit?: number
}

/**
 * Fetch zones list với filters
 */
export const fetchZones = async (params: FetchZonesParams = {}): Promise<ZonesApiResponse> => {
  const baseUrl = getBaseUrl()
  const useExternal = ZONE_SERVICE_CONFIG.USE_EXTERNAL_API
  
  // Build query string
  const queryParams = new URLSearchParams()
  if (params.province) queryParams.append("province", params.province)
  if (params.kind && params.kind !== "ALL") queryParams.append("kind", params.kind)
  if (params.keyword) queryParams.append("keyword", params.keyword)
  if (params.sortBy) queryParams.append("sortBy", params.sortBy)
  if (params.order) queryParams.append("order", params.order)
  if (params.page) queryParams.append("page", params.page.toString())
  if (params.limit) queryParams.append("limit", params.limit.toString())

  const endpoint = useExternal
    ? `${baseUrl}/zones?${queryParams.toString()}`
    : `${baseUrl}/zones?${queryParams.toString()}`

  logApiCall(endpoint, useExternal)

  try {
    const response = await fetchWithTimeout(endpoint)

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const data = await response.json()
    return data as ZonesApiResponse
  } catch (error) {
    console.error("❌ [ZoneService] Error fetching zones:", error)
    throw error
  }
}

/**
 * Fetch zone detail by code
 */
export const fetchZoneByCode = async (code: string): Promise<ZoneDetailApiResponse> => {
  const baseUrl = getBaseUrl()
  const useExternal = ZONE_SERVICE_CONFIG.USE_EXTERNAL_API

  const endpoint = useExternal
    ? `${baseUrl}/zones/${code}`
    : `${baseUrl}/zones/${code}`

  logApiCall(endpoint, useExternal)

  try {
    const response = await fetchWithTimeout(endpoint)

    if (!response.ok) {
      if (response.status === 404) {
        return { zone: null }
      }
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const data = await response.json()
    return data as ZoneDetailApiResponse
  } catch (error) {
    console.error(`❌ [ZoneService] Error fetching zone ${code}:`, error)
    throw error
  }
}

/**
 * Fetch GeoJSON for map (optimized)
 * Chỉ trả về fields cần thiết cho map
 */
export const fetchZonesGeoJSON = async (): Promise<any> => {
  const baseUrl = getBaseUrl()
  const useExternal = ZONE_SERVICE_CONFIG.USE_EXTERNAL_API

  const endpoint = useExternal
    ? `${baseUrl}/zones/geojson`
    : "/data/industrial_zones.geojson" // Fallback to static file

  logApiCall(endpoint, useExternal)

  try {
    const response = await fetchWithTimeout(endpoint)

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error("❌ [ZoneService] Error fetching GeoJSON:", error)
    throw error
  }
}

/**
 * Fetch provinces list (for filters)
 */
export const fetchProvinces = async (): Promise<string[]> => {
  const baseUrl = getBaseUrl()
  const useExternal = ZONE_SERVICE_CONFIG.USE_EXTERNAL_API

  const endpoint = useExternal
    ? `${baseUrl}/provinces`
    : `${baseUrl}/zones?limit=1000` // Fallback: get all zones and extract provinces

  logApiCall(endpoint, useExternal)

  try {
    const response = await fetchWithTimeout(endpoint)

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    const data = await response.json()

    // If external API, expect { provinces: string[] }
    if (useExternal && data.provinces) {
      return data.provinces
    }

    // If internal API, extract unique provinces from zones
    if (data.zones) {
      const provinces = [...new Set(data.zones.map((z: Zone) => z.province))] as string[]
      return provinces.sort()
    }

    return []
  } catch (error) {
    console.error("❌ [ZoneService] Error fetching provinces:", error)
    return []
  }
}

// ============================================
// EXPORT CONFIG (for debugging)
// ============================================
export const getZoneServiceConfig = () => ZONE_SERVICE_CONFIG
