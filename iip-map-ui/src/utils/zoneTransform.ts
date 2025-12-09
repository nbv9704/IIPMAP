// ============================================
// ZONE DATA TRANSFORM UTILITIES
// ============================================

import { IndustrialZoneGeoJSON, Zone } from "@/types/zone.types"

/**
 * Chuyển đổi giá từ nghìn đồng/m²/năm sang USD/m²/năm
 * Tỷ giá: 1 USD = 26,360 VND (26.36 nghìn đồng)
 */
export function convertPriceToUSD(priceVND: number): number {
  const exchangeRate = 26.36
  return priceVND / exchangeRate
}

/**
 * Format giá hiển thị (USD ngắn gọn hơn VND)
 */
export function formatPrice(priceVND: number): string {
  const priceUSD = convertPriceToUSD(priceVND)
  return `$${priceUSD.toFixed(1)}/m²/năm`
}

/**
 * Xác định trạng thái quỹ đất dựa trên tỷ lệ lấp đầy
 */
export function getLandStatus(occupancy: number): string {
  if (occupancy >= 70) return "Ít"
  if (occupancy >= 30) return "Còn"
  return "Nhiều"
}

/**
 * Format diện tích
 */
export function formatArea(acreage: number): string {
  return `${acreage} ha`
}

/**
 * Lấy URL hình ảnh, fallback nếu không có
 */
export function getImageUrl(images?: string): string {
  if (!images || images.trim() === "") {
    return "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=500&q=60"
  }
  
  // Nếu là URL đầy đủ, đảm bảo dùng https
  if (images.startsWith("http://") || images.startsWith("https://")) {
    // Convert http to https
    return images.replace("http://", "https://")
  }
  
  // Nếu là relative path, đảm bảo không có double slashes
  const cleanPath = images.startsWith("/") ? images : `/${images}`
  return `https://api.iipvietnam.vn${cleanPath}`
}

/**
 * Transform GeoJSON feature thành Zone object
 */
export function transformGeoJSONToZone(feature: IndustrialZoneGeoJSON): Zone {
  const props = feature.properties
  const priceRaw = parseFloat(props.price) || 0

  return {
    code: props.code,
    name: props.name,
    address: props.address,
    province: props.province,
    area: formatArea(props.acreage),
    price: formatPrice(priceRaw),
    priceRaw,
    occupancy: props.occupancy,
    landStatus: getLandStatus(props.occupancy),
    kind: props.kind,
    image: getImageUrl(props.images),
    coordinates: feature.geometry.coordinates,
    timeline: undefined, // Có thể thêm logic tính toán nếu cần
    updatedAt: props.updated_at,
  }
}

/**
 * Transform toàn bộ GeoJSON FeatureCollection
 */
export function transformGeoJSONCollection(
  geojson: { features: IndustrialZoneGeoJSON[] }
): Zone[] {
  return geojson.features.map(transformGeoJSONToZone)
}

/**
 * Filter zones theo province
 */
export function filterByProvince(zones: Zone[], province: string): Zone[] {
  if (!province) return zones
  return zones.filter((zone) => 
    zone.province.toLowerCase().includes(province.toLowerCase())
  )
}

/**
 * Filter zones theo kind (KCN/CCN)
 */
export function filterByKind(zones: Zone[], kind: "KCN" | "CCN" | "ALL"): Zone[] {
  if (kind === "ALL") return zones
  return zones.filter((zone) => zone.kind === kind)
}

/**
 * Filter zones theo price range
 */
export function filterByPriceRange(
  zones: Zone[],
  minPrice: number,
  maxPrice: number
): Zone[] {
  return zones.filter(
    (zone) => zone.priceRaw >= minPrice && zone.priceRaw <= maxPrice
  )
}

/**
 * Search zones theo keyword
 */
export function searchZones(zones: Zone[], keyword: string): Zone[] {
  if (!keyword) return zones
  
  const lowerKeyword = keyword.toLowerCase()
  return zones.filter(
    (zone) =>
      zone.name.toLowerCase().includes(lowerKeyword) ||
      zone.address.toLowerCase().includes(lowerKeyword) ||
      zone.province.toLowerCase().includes(lowerKeyword)
  )
}

/**
 * Sort zones
 */
export function sortZones(
  zones: Zone[],
  sortBy: "name" | "price" | "area" | "occupancy",
  order: "asc" | "desc" = "asc"
): Zone[] {
  const sorted = [...zones].sort((a, b) => {
    let comparison = 0

    switch (sortBy) {
      case "name":
        comparison = a.name.localeCompare(b.name)
        break
      case "price":
        comparison = a.priceRaw - b.priceRaw
        break
      case "area":
        comparison = parseFloat(a.area) - parseFloat(b.area)
        break
      case "occupancy":
        comparison = a.occupancy - b.occupancy
        break
    }

    return order === "asc" ? comparison : -comparison
  })

  return sorted
}
