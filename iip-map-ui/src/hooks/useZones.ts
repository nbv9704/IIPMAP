import { useState, useEffect, useMemo } from "react"
import { Zone } from "@/types/zone.types"
import { fetchZones, fetchZoneByCode, FetchZonesParams } from "@/services/zoneService"
import { useLanguage } from "@/hooks/useLanguage"
import {
  useGetIndustrialAreasQuery,
  useGetIndustrialAreaByCodeQuery,
} from "@/redux/slice/industrialAreaApiSlice"
import { transformToZones, transformToZone } from "@/utils/industrialAreaTransformers"
import { ApprovalStatus } from "@/types/industrialArea.backend.types"

interface UseZonesOptions {
  province?: string
  kind?: "KCN" | "CCN" | "ALL"
  keyword?: string
  sortBy?: "name" | "price" | "area" | "occupancy"
  order?: "asc" | "desc"
  page?: number
  limit?: number
  enabled?: boolean // Cho phép tắt auto-fetch
  useBackendApi?: boolean // Toggle between backend API and mock data
}

interface UseZonesResult {
  zones: Zone[]
  total: number
  page: number
  totalPages: number
  isLoading: boolean
  error: string | null
  refetch: () => void
}

export function useZones(options: UseZonesOptions = {}): UseZonesResult {
  const {
    province = "",
    kind = "ALL",
    keyword = "",
    sortBy = "name",
    order = "asc",
    page = 1,
    limit = 20,
    enabled = true,
    useBackendApi = false, // Default to mock data for now
  } = options

  const { currentLang } = useLanguage()

  // Backend API query parameters
  const backendParams = useMemo(() => ({
    skipCount: (page - 1) * limit,
    maxResultCount: limit,
    filter: keyword || undefined,
    // locationId: province ? getLocationIdByName(province) : undefined, // TODO: Implement location lookup
    isActive: true,
    approvalStatus: ApprovalStatus.Approved,
    sorting: `${sortBy} ${order}`,
  }), [page, limit, keyword, province, sortBy, order])

  // Backend API call
  const {
    data: backendData,
    isLoading: backendLoading,
    error: backendError,
    refetch: backendRefetch,
  } = useGetIndustrialAreasQuery(backendParams, {
    skip: !enabled || !useBackendApi,
  })

  // Transform backend data to Zone format
  const backendZones = useMemo(() => {
    if (!backendData) return []
    let zones = transformToZones(backendData.items, currentLang)
    
    // Client-side filtering for kind (since backend doesn't have this filter)
    if (kind !== "ALL") {
      zones = zones.filter(z => z.kind === kind)
    }
    
    return zones
  }, [backendData, currentLang, kind])

  const backendTotal = backendData?.totalCount || 0
  const backendTotalPages = Math.ceil(backendTotal / limit)

  // Mock data fallback
  const [zones, setZones] = useState<Zone[]>([])
  const [total, setTotal] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [currentPage, setCurrentPage] = useState(page)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchZonesData = async () => {
    if (!enabled || useBackendApi) return

    setIsLoading(true)
    setError(null)

    try {
      const params: FetchZonesParams = {
        province: province || undefined,
        kind: kind !== "ALL" ? kind : undefined,
        keyword: keyword || undefined,
        sortBy,
        order,
        page,
        limit,
      }

      const data = await fetchZones(params)
      setZones(data.zones)
      setTotal(data.total)
      setTotalPages(data.totalPages)
      setCurrentPage(data.page)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error")
      console.error("Error fetching zones:", err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchZonesData()
  }, [province, kind, keyword, sortBy, order, page, limit, enabled, useBackendApi])

  // Return backend data if using backend API, otherwise return mock data
  if (useBackendApi) {
    return {
      zones: backendZones,
      total: backendTotal,
      page,
      totalPages: backendTotalPages,
      isLoading: backendLoading,
      error: backendError ? "Failed to fetch zones from backend" : null,
      refetch: backendRefetch,
    }
  }

  return {
    zones,
    total,
    page: currentPage,
    totalPages,
    isLoading,
    error,
    refetch: fetchZonesData,
  }
}

// Hook để lấy chi tiết 1 zone
export function useZoneDetail(code: string | null, useBackendApi: boolean = false) {
  const { currentLang } = useLanguage()

  // Backend API call
  const {
    data: backendDto,
    isLoading: backendLoading,
    error: backendError,
  } = useGetIndustrialAreaByCodeQuery(code || "", {
    skip: !code || !useBackendApi,
  })

  // Transform backend DTO to Zone
  const backendZone = useMemo(() => {
    if (!backendDto) return null
    return transformToZone(backendDto, currentLang)
  }, [backendDto, currentLang])

  // Mock data fallback
  const [zone, setZone] = useState<Zone | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!code || useBackendApi) {
      setZone(null)
      return
    }

    const fetchZoneDetail = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const data = await fetchZoneByCode(code)
        setZone(data.zone)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error")
        console.error("Error fetching zone detail:", err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchZoneDetail()
  }, [code, useBackendApi])

  // Return backend data if using backend API, otherwise return mock data
  if (useBackendApi) {
    return {
      zone: backendZone,
      isLoading: backendLoading,
      error: backendError ? "Failed to fetch zone detail from backend" : null,
    }
  }

  return { zone, isLoading, error }
}
