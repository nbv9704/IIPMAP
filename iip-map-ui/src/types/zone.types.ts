// ============================================
// ZONE TYPES
// ============================================

import { LanguageCode } from "@/hooks/useLanguage"

// GeoJSON Feature từ industrial_zones.geojson
export interface IndustrialZoneGeoJSON {
  type: "Feature"
  geometry: {
    type: "Point"
    coordinates: [number, number] // [lng, lat]
  }
  properties: {
    name: string
    code: string
    address: string
    province: string
    price: string // Giá thuê (nghìn đồng/m²/năm)
    acreage: number // Diện tích (hecta)
    occupancy: number // Tỷ lệ lấp đầy (%)
    kind: "KCN" | "CCN" // Khu công nghiệp / Cụm công nghiệp
    images?: string
    type_action?: number
    type_level_up?: number
    career_id?: string | null
    type_id?: string | null
    accepted?: boolean
    province_id?: string
    district_id?: string
    commune_id?: string | null
    source?: string
    updated_at?: string
  }
}

// Zone data cho app (đã transform)
export interface Zone {
  code: string // Slug/ID
  name: string
  address: string
  province: string
  area: string // "72.2 ha"
  price: string // "$2.5/m²/năm" (USD format - ngắn gọn)
  priceRaw: number // Giá gốc VND (nghìn đồng)
  occupancy: number // Tỷ lệ lấp đầy (%)
  landStatus: string // "Nhiều", "Còn", "Ít"
  kind: "KCN" | "CCN"
  image: string
  coordinates: [number, number]
  timeline?: string // Thời gian hoạt động (nếu có)
  updatedAt?: string
}

// Zone với multilang support
export interface ZoneMultilang extends Zone {
  translations?: {
    [key in LanguageCode]?: {
      name: string
      address: string
      landStatus: string
    }
  }
}

// API Response
export interface ZonesApiResponse {
  zones: Zone[]
  total: number
}

export interface ZoneDetailApiResponse {
  zone: Zone | null
}
