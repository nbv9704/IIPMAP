// ============================================
// ZONE TYPES
// ============================================

import { LanguageCode } from "@/hooks/useLanguage"

/**
 * Zone Status Enum
 */
export enum ZoneStatus {
  DRAFT = 0,
  ACTIVE = 1,
  INACTIVE = 2,
}

/**
 * Zone Approval Status Enum
 */
export enum ZoneApprovalStatus {
  PENDING = 0,
  APPROVED = 1,
  REJECTED = 2,
}

/**
 * Backend API Response (PascalCase from ABP Framework)
 * Matches actual database schema from BACKEND_FINALIZE.md
 */
export interface ZoneBackendDto {
  Id: string
  Code: string
  Name?: string
  IsActive: number // 0 or 1
  LocationId?: string
  AddressDetail?: string
  Latitude?: number
  Longitude?: number
  TotalArea: number
  OccupiedArea: number
  VacantArea: number
  CategoryId?: string
  IndustryCode?: string
  Status: number // ZoneStatus
  ApprovalStatus: number // ZoneApprovalStatus
  Images?: string
  EstablishedDate?: string
  OperationStartDate?: string
  InvestorName?: string
  ManagementUnit?: string
  ContactPhone?: string
  ContactEmail?: string
  Website?: string
  ExtraProperties?: string // JSON string
  ConcurrencyStamp?: string
  CreationTime: string
  CreatorId?: string
  LastModificationTime?: string
  LastModifierId?: string
  IsDeleted: number // 0 or 1
  DeleterId?: string
  DeletionTime?: string
  landLeasePrice?: number
  // Additional fields from GeoJSON
  ProvinceId?: string
  DistrictId?: string
  CommuneId?: string
  Content?: string
}

/**
 * Frontend Zone DTO (camelCase)
 * Transformed from backend response
 */
export interface ZoneDto {
  // Core fields
  id: string
  code: string
  name: string
  
  // Status fields
  isActive: boolean
  status: ZoneStatus
  approvalStatus: ZoneApprovalStatus
  isDeleted: boolean
  
  // Location fields
  locationId?: string
  provinceId?: string
  districtId?: string
  communeId?: string
  address?: string
  latitude?: number
  longitude?: number
  coordinates: [number, number] // [lng, lat]
  
  // Area fields
  totalArea: number // hecta
  occupiedArea: number // hecta
  vacantArea: number // hecta
  occupancy: number // % (calculated)
  
  // Financial
  landLeasePrice?: number // VND/m²/năm
  price?: string // Formatted price
  
  // Classification
  kind: "KCN" | "CCN"
  categoryId?: string
  industryCode?: string
  careerId?: string
  typeId?: string
  
  // Content
  content?: string
  images?: string
  
  // Contact & Management
  investorName?: string
  managementUnit?: string
  contactPhone?: string
  contactEmail?: string
  website?: string
  
  // Dates
  establishedDate?: string
  operationStartDate?: string
  validFrom?: number // Year
  
  // Metadata
  extraProperties?: Record<string, any>
  concurrencyStamp?: string
  source?: string
  
  // Audit fields
  creationTime: string
  creatorId?: string
  lastModificationTime?: string
  lastModifierId?: string
  deleterId?: string
  deletionTime?: string
  
  // Legacy fields (for backward compatibility)
  typeAction?: number
  typeLevelUp?: number
}

// GeoJSON Feature từ industrial_zones.geojson (Legacy)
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

/**
 * Zone data cho app (đã transform) - Legacy format
 * Kept for backward compatibility with existing components
 */
export interface Zone {
  code: string // Slug/ID từ API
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
  
  // New fields from backend schema
  isActive?: boolean
  approvalStatus?: ZoneApprovalStatus
  establishedDate?: string
  operationStartDate?: string
  investorName?: string
  managementUnit?: string
  contactPhone?: string
  contactEmail?: string
  website?: string
  content?: string // HTML content - Mô tả chi tiết
  views?: number // Số lượt xem
}

/**
 * Zone với multilang support
 */
export interface ZoneMultilang extends Zone {
  translations?: {
    [key in LanguageCode]?: {
      name: string
      address: string
      landStatus: string
    }
  }
}

/**
 * API Response for zones list
 * Using Zone (legacy format) for backward compatibility with existing components
 */
export interface ZonesApiResponse {
  zones: Zone[]
  total: number
  page: number
  limit: number
  totalPages: number
}

/**
 * API Response for zone detail
 * Using Zone (legacy format) for backward compatibility with existing components
 */
export interface ZoneDetailApiResponse {
  zone: Zone | null
}

/**
 * Query parameters for zones API
 */
export interface ZoneQueryParams {
  province?: string
  kind?: "KCN" | "CCN" | "ALL"
  keyword?: string
  sortBy?: "name" | "price" | "area" | "occupancy"
  order?: "asc" | "desc"
  page?: number
  limit?: number
  status?: ZoneStatus
  approvalStatus?: ZoneApprovalStatus
  isActive?: boolean
}
