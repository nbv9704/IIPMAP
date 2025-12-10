// ============================================
// USE ZONE FILTERS HOOK
// ============================================
// Custom hook để quản lý filter states và URL sync cho zones

import { useState, useEffect, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import { filterZones } from "@/utils/zoneFilters"
import type { Zone } from "@/types/zone.types"

/**
 * Filter states cho zones
 */
export interface ZoneFilters {
  kind: "ALL" | "KCN" | "CCN"
  province: string
  area: string
  price: string
}

/**
 * Return type của useZoneFilters hook
 */
export interface UseZoneFiltersReturn {
  filters: ZoneFilters
  setKind: (kind: "ALL" | "KCN" | "CCN") => void
  setProvince: (province: string) => void
  setArea: (area: string) => void
  setPrice: (price: string) => void
  resetFilters: () => void
  filteredZones: Zone[]
  hasActiveFilters: boolean
}

/**
 * Custom hook để quản lý zone filters với URL sync
 * 
 * @param rawZones - Array zones từ API (chưa filter)
 * @returns Filter states và filtered zones
 * 
 * @example
 * const { filters, setKind, filteredZones } = useZoneFilters(allZones)
 * 
 * // Change filter
 * setKind("KCN")
 * 
 * // Use filtered zones
 * {filteredZones.map(zone => <ZoneCard key={zone.code} zone={zone} />)}
 */
export function useZoneFilters(rawZones: Zone[]): UseZoneFiltersReturn {
  const searchParams = useSearchParams()

  // Initialize filters from URL params
  const [filters, setFilters] = useState<ZoneFilters>({
    kind: (searchParams.get("kind") as "ALL" | "KCN" | "CCN") || "ALL",
    province: searchParams.get("province") || "",
    area: searchParams.get("area") || "",
    price: searchParams.get("price") || "",
  })

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams()

    if (filters.kind !== "ALL") params.set("kind", filters.kind)
    if (filters.province && filters.province !== "Địa điểm")
      params.set("province", filters.province)
    if (filters.area && filters.area !== "Quy mô") params.set("area", filters.area)
    if (filters.price && filters.price !== "Giá thuê")
      params.set("price", filters.price)

    const queryString = params.toString()

    // Chỉ thêm #zones khi có filter, nếu không có filter thì giữ URL gốc "/"
    const hasFilters = queryString.length > 0
    const newUrl = hasFilters ? `/?${queryString}#zones` : "/"

    // Update URL without page reload
    window.history.replaceState({}, "", newUrl)
  }, [filters])

  // Filter zones using utility function
  const filteredZones = useMemo(() => {
    return filterZones(
      rawZones,
      filters.area && filters.area !== "Quy mô" ? filters.area : undefined,
      filters.price && filters.price !== "Giá thuê" ? filters.price : undefined
    )
  }, [rawZones, filters.area, filters.price])

  // Check if any filters are active
  const hasActiveFilters = useMemo(() => {
    return (
      filters.kind !== "ALL" ||
      (filters.province !== "" && filters.province !== "Địa điểm") ||
      (filters.area !== "" && filters.area !== "Quy mô") ||
      (filters.price !== "" && filters.price !== "Giá thuê")
    )
  }, [filters])

  // Setter functions
  const setKind = (kind: "ALL" | "KCN" | "CCN") => {
    setFilters((prev) => ({ ...prev, kind }))
  }

  const setProvince = (province: string) => {
    setFilters((prev) => ({ ...prev, province }))
  }

  const setArea = (area: string) => {
    setFilters((prev) => ({ ...prev, area }))
  }

  const setPrice = (price: string) => {
    setFilters((prev) => ({ ...prev, price }))
  }

  const resetFilters = () => {
    setFilters({
      kind: "ALL",
      province: "",
      area: "",
      price: "",
    })
  }

  return {
    filters,
    setKind,
    setProvince,
    setArea,
    setPrice,
    resetFilters,
    filteredZones,
    hasActiveFilters,
  }
}
