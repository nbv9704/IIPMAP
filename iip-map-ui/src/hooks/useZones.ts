import { useState, useEffect } from "react"
import { Zone } from "@/types/zone.types"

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

  const fetchZones = async () => {
    if (!enabled) return

    setIsLoading(true)
    setError(null)

    try {
      const params = new URLSearchParams()
      if (province) params.append("province", province)
      if (kind !== "ALL") params.append("kind", kind)
      if (keyword) params.append("keyword", keyword)
      params.append("sortBy", sortBy)
      params.append("order", order)
      params.append("page", page.toString())
      params.append("limit", limit.toString())

      const response = await fetch(`/api/zones?${params.toString()}`)
      
      if (!response.ok) {
        throw new Error("Failed to fetch zones")
      }

      const data = await response.json()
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
    fetchZones()
  }, [province, kind, keyword, sortBy, order, page, limit, enabled])

  return {
    zones,
    total,
    page: currentPage,
    totalPages,
    isLoading,
    error,
    refetch: fetchZones,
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

    const fetchZone = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const response = await fetch(`/api/zones/${code}`)
        
        if (!response.ok) {
          throw new Error("Zone not found")
        }

        const data = await response.json()
        setZone(data.zone)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error")
        console.error("Error fetching zone detail:", err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchZone()
  }, [code])

  return { zone, isLoading, error }
}
