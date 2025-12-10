import { useState, useEffect } from "react"
import { Zone } from "@/types/zone.types"
import { fetchZones, fetchZoneByCode, FetchZonesParams } from "@/services/zoneService"

interface UseZonesOptions {
  province?: string
  kind?: "KCN" | "CCN" | "ALL"
  keyword?: string
  sortBy?: "name" | "price" | "area" | "occupancy"
  order?: "asc" | "desc"
  page?: number
  limit?: number
  enabled?: boolean // Cho phép tắt auto-fetch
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
  } = options

  const [zones, setZones] = useState<Zone[]>([])
  const [total, setTotal] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [currentPage, setCurrentPage] = useState(page)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchZonesData = async () => {
    if (!enabled) return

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
  }, [province, kind, keyword, sortBy, order, page, limit, enabled])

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
export function useZoneDetail(code: string | null) {
  const [zone, setZone] = useState<Zone | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!code) {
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
  }, [code])

  return { zone, isLoading, error }
}
