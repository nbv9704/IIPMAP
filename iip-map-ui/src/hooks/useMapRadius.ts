// ============================================
// USE MAP RADIUS HOOK
// ============================================
// Custom hook để quản lý radius search trên map

import { useState, useCallback } from "react"
import type mapboxgl from "mapbox-gl"
import { makeCircleGeoJSON, findZonesInRadius } from "@/utils/mapHelpers"

/**
 * Return type của useMapRadius hook
 */
export interface UseMapRadiusReturn {
  radiusKm: number
  setRadiusKm: (radius: number) => void
  lastSearchPoint: [number, number] | null
  setLastSearchPoint: (point: [number, number] | null) => void
  searchInRadius: (
    map: mapboxgl.Map | null,
    industrialData: any,
    onComplete?: (nearbyCount: number) => void
  ) => void
  clearRadius: (map: mapboxgl.Map | null) => void
}

/**
 * Custom hook để quản lý radius search functionality
 * 
 * @returns Radius state và handlers
 * 
 * @example
 * const { radiusKm, searchInRadius, clearRadius } = useMapRadius()
 * 
 * // Search in radius
 * searchInRadius(map, industrialData, (count) => {
 *   alert(`Found ${count} zones`)
 * })
 * 
 * // Clear radius
 * clearRadius(map)
 */
export function useMapRadius(): UseMapRadiusReturn {
  const [radiusKm, setRadiusKm] = useState(100)
  const [lastSearchPoint, setLastSearchPoint] = useState<
    [number, number] | null
  >(null)

  /**
   * Search zones in radius
   */
  const searchInRadius = useCallback(
    (
      map: mapboxgl.Map | null,
      industrialData: any,
      onComplete?: (nearbyCount: number) => void
    ) => {
      if (!map || !industrialData || !lastSearchPoint) {
        alert("Vui lòng tìm kiếm một địa điểm trước")
        return
      }

      // Convert GeoJSON features to zones format
      interface ZoneWithFeature {
        coordinates: [number, number]
        feature: any
      }

      const zones: ZoneWithFeature[] = industrialData.features.map(
        (feature: any) => ({
          coordinates: feature.geometry?.coordinates as [number, number],
          feature,
        })
      )

      // Find zones in radius using utility function
      const nearby = findZonesInRadius<ZoneWithFeature>(
        lastSearchPoint,
        zones,
        radiusKm
      )

      console.log(`Found ${nearby.length} zones within ${radiusKm}km`)

      // Add circle layer using utility function
      const circleGeoJSON = makeCircleGeoJSON(lastSearchPoint, radiusKm)

      if (map.getSource("search-circle")) {
        ;(map.getSource("search-circle") as mapboxgl.GeoJSONSource).setData(
          circleGeoJSON
        )
      } else {
        map.addSource("search-circle", {
          type: "geojson",
          data: circleGeoJSON,
        })
        map.addLayer({
          id: "search-circle-layer",
          type: "line",
          source: "search-circle",
          paint: {
            "line-color": "#00e5ff",
            "line-width": 2,
            "line-dasharray": [2, 2],
          },
        })
      }

      // Highlight nearby zones
      if (map.getSource("nearby-zones")) {
        ;(map.getSource("nearby-zones") as mapboxgl.GeoJSONSource).setData({
          type: "FeatureCollection",
          features: nearby.map((item) => item.zone.feature),
        })
      } else {
        map.addSource("nearby-zones", {
          type: "geojson",
          data: {
            type: "FeatureCollection",
            features: nearby.map((item) => item.zone.feature),
          },
        })
        map.addLayer({
          id: "nearby-zones-layer",
          type: "circle",
          source: "nearby-zones",
          paint: {
            "circle-radius": [
              "interpolate",
              ["linear"],
              ["zoom"],
              5,
              6,
              12,
              12,
            ],
            "circle-color": "#00e5ff",
            "circle-stroke-color": "#fff",
            "circle-stroke-width": 2,
          },
        })
      }

      // Call completion callback
      if (onComplete) {
        onComplete(nearby.length)
      }
    },
    [radiusKm, lastSearchPoint]
  )

  /**
   * Clear radius search
   */
  const clearRadius = useCallback((map: mapboxgl.Map | null) => {
    if (!map) return

    // Remove circle layer
    if (map.getLayer("search-circle-layer")) {
      map.removeLayer("search-circle-layer")
    }
    if (map.getSource("search-circle")) {
      map.removeSource("search-circle")
    }

    // Remove nearby zones layer
    if (map.getLayer("nearby-zones-layer")) {
      map.removeLayer("nearby-zones-layer")
    }
    if (map.getSource("nearby-zones")) {
      map.removeSource("nearby-zones")
    }
  }, [])

  return {
    radiusKm,
    setRadiusKm,
    lastSearchPoint,
    setLastSearchPoint,
    searchInRadius,
    clearRadius,
  }
}
