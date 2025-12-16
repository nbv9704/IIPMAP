// ============================================
// MAP HELPER UTILITIES
// ============================================
// Các hàm tiện ích cho xử lý bản đồ và tính toán địa lý

import { EARTH_RADIUS_KM, CIRCLE_POINTS } from "@/constants/mapConstants"
import type mapboxgl from "mapbox-gl"

/**
 * Tính khoảng cách giữa 2 điểm trên Trái Đất sử dụng Haversine formula
 * 
 * @param lat1 - Vĩ độ điểm 1 (degrees)
 * @param lon1 - Kinh độ điểm 1 (degrees)
 * @param lat2 - Vĩ độ điểm 2 (degrees)
 * @param lon2 - Kinh độ điểm 2 (degrees)
 * @returns Khoảng cách tính bằng km
 * 
 * @example
 * const distance = calculateDistanceKm(21.0278, 105.8342, 10.8231, 106.6297)
 * console.log(distance) // ~1150 km (Hà Nội -> TP.HCM)
 */
export function calculateDistanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2
  return EARTH_RADIUS_KM * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

/**
 * Tạo GeoJSON LineString cho hình tròn trên bản đồ
 * Sử dụng để vẽ bán kính tìm kiếm
 * 
 * @param center - Tọa độ trung tâm [longitude, latitude]
 * @param radiusKm - Bán kính tính bằng km
 * @param points - Số điểm để vẽ hình tròn (mặc định từ CIRCLE_POINTS)
 * @returns GeoJSON Feature với LineString geometry
 * 
 * @example
 * const circle = makeCircleGeoJSON([105.8342, 21.0278], 50)
 * map.addSource('search-circle', { type: 'geojson', data: circle })
 */
export function makeCircleGeoJSON(
  center: [number, number],
  radiusKm: number,
  points: number = CIRCLE_POINTS
): GeoJSON.Feature<GeoJSON.LineString> {
  const [lng, lat] = center
  const coords: number[][] = []
  const d = radiusKm / EARTH_RADIUS_KM
  const latRad = (lat * Math.PI) / 180
  const lngRad = (lng * Math.PI) / 180

  for (let i = 0; i <= points; i++) {
    const bearing = (i * 360) / points
    const bearingRad = (bearing * Math.PI) / 180
    const lat2 = Math.asin(
      Math.sin(latRad) * Math.cos(d) +
        Math.cos(latRad) * Math.sin(d) * Math.cos(bearingRad)
    )
    const lng2 =
      lngRad +
      Math.atan2(
        Math.sin(bearingRad) * Math.sin(d) * Math.cos(latRad),
        Math.cos(d) - Math.sin(latRad) * Math.sin(lat2)
      )
    coords.push([(lng2 * 180) / Math.PI, (lat2 * 180) / Math.PI])
  }

  return {
    type: "Feature",
    properties: {},
    geometry: {
      type: "LineString",
      coordinates: coords,
    },
  }
}

/**
 * Đảm bảo một layer luôn ở trên cùng của bản đồ
 * Hữu ích khi cần industrial zones luôn hiển thị trên các layer khác
 * 
 * @param map - Mapbox map instance
 * @param layerId - ID của layer cần đưa lên trên
 * 
 * @example
 * ensureLayerOnTop(map, 'industrial-zones-circles')
 */
export function ensureLayerOnTop(
  map: mapboxgl.Map | null,
  layerId: string
): void {
  if (!map || !map.getLayer(layerId)) return
  map.moveLayer(layerId) // Move to top (no beforeId parameter)
}

/**
 * Tìm các zones trong bán kính từ một điểm
 * 
 * @param centerPoint - Tọa độ trung tâm [longitude, latitude]
 * @param zones - Array các zones với coordinates
 * @param radiusKm - Bán kính tìm kiếm (km)
 * @returns Array các zones trong bán kính, kèm khoảng cách
 * 
 * @example
 * const nearby = findZonesInRadius([105.8342, 21.0278], allZones, 50)
 * console.log(nearby) // [{ zone, distance: 12.5 }, ...]
 */
export function findZonesInRadius<T extends { coordinates: [number, number] }>(
  centerPoint: [number, number],
  zones: T[],
  radiusKm: number
): Array<{ zone: T; distance: number }> {
  const [centerLng, centerLat] = centerPoint
  const nearby: Array<{ zone: T; distance: number }> = []

  zones.forEach((zone) => {
    const [zoneLng, zoneLat] = zone.coordinates
    const distance = calculateDistanceKm(centerLat, centerLng, zoneLat, zoneLng)
    
    if (distance <= radiusKm) {
      nearby.push({ zone, distance })
    }
  })

  // Sort by distance (closest first)
  return nearby.sort((a, b) => a.distance - b.distance)
}

/**
 * Format tọa độ thành string hiển thị
 * 
 * @param coordinates - [longitude, latitude]
 * @param precision - Số chữ số thập phân (mặc định 4)
 * @returns String formatted "lat, lng"
 * 
 * @example
 * formatCoordinates([105.8342, 21.0278]) // "21.0278, 105.8342"
 */
export function formatCoordinates(
  coordinates: [number, number],
  precision: number = 4
): string {
  const [lng, lat] = coordinates
  return `${lat.toFixed(precision)}, ${lng.toFixed(precision)}`
}

/**
 * Kiểm tra xem một điểm có nằm trong bounds không
 * 
 * @param point - [longitude, latitude]
 * @param bounds - [[minLng, minLat], [maxLng, maxLat]]
 * @returns true nếu điểm nằm trong bounds
 * 
 * @example
 * const isInVietnam = isPointInBounds([105.8342, 21.0278], [[102, 8], [110, 24]])
 */
export function isPointInBounds(
  point: [number, number],
  bounds: [[number, number], [number, number]]
): boolean {
  const [lng, lat] = point
  const [[minLng, minLat], [maxLng, maxLat]] = bounds
  return lng >= minLng && lng <= maxLng && lat >= minLat && lat <= maxLat
}
