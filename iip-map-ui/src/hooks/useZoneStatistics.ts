import { useMemo } from "react"
import { useGetZoneStatisticsQuery } from "@/redux/slice/zonesApiSlice"

/**
 * Hook to fetch zone statistics for hero banner
 * Calls /statistics endpoint which loads ALL zones and calculates aggregated data
 */
export function useZoneStatistics() {
  const {
    data: statsData,
    isLoading,
    isFetching,
    error,
    refetch,
  } = useGetZoneStatisticsQuery()

  // Transform and format statistics
  const statistics = useMemo(() => {
    if (!statsData) {
      return {
        totalZones: 0,
        kcnCount: 0, // Industrial Parks
        ccnCount: 0, // Industrial Clusters
        totalArea: 0,
        totalVacantArea: 0,
        occupancyRate: 0,
        totalProvinces: 0,
      }
    }

    return {
      totalZones: statsData.totalZones,
      kcnCount: statsData.totalKcn || 0,
      ccnCount: statsData.totalCcn || 0,
      totalArea: statsData.totalArea,
      totalVacantArea: statsData.totalVacantArea,
      occupancyRate: statsData.occupancyRate,
      totalProvinces: statsData.totalProvinces,
    }
  }, [statsData])

  // Format number with commas (1,000)
  const formatNumber = (num: number) => {
    return num.toLocaleString('en-US')
  }

  // Format area (round and add "ha")
  const formatArea = (area: number) => {
    return `${formatNumber(Math.round(area))} ha`
  }

  return {
    statistics,
    isLoading: isLoading || isFetching,
    error: error ? "Failed to fetch zone statistics" : null,
    refetch,
    // Helper formatters
    formatNumber,
    formatArea,
  }
}
