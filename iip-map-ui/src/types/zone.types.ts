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
  REVISED = 3,
}

/**
 * Backend API Response (camelCase from ABP Framework API)
 * Matches actual API response structure from /api/app/industrial-areas
 * Updated to match Industrial_Area.md schema (2024-12-19)
 */
export interface ZoneBackendDto {
  // Primary Key
  id: string // char(36) - GUID
  code?: string // varchar(100) - Unique code (optional in /public-featured endpoint)
  
  // Basic Info
  isActive?: boolean // tinyint(1) - Active status (optional in /public-featured)
  name?: string // Direct name field (from /public-featured endpoint)
  slug?: string // URL slug (from /public-featured endpoint)
  
  // Location
  locationId?: string // char(36) - Foreign key to location table
  locationName?: string // Populated from join
  addressDetail?: string // varchar(500)
  latitude?: number // decimal(10,8)
  longitude?: number // decimal(11,8)
  
  // Area (hecta) - All required in DB
  totalArea: number // decimal(18,2)
  occupiedArea?: number // decimal(18,2) (optional in /public-featured)
  vacantArea?: number // decimal(18,2) (optional in /public-featured)
  occupancyRate?: number // Calculated percentage (not in DB, computed)
  
  // Classification
  categoryId?: string // char(36) - Foreign key to category table
  categoryName?: string // Populated from join
  industryCode?: string // varchar(50)
  
  // Status
  status?: number // tinyint - 0=Pending, 1=Active, 2=Inactive (optional in /public-featured)
  approvalStatus?: number // tinyint - 0=Draft, 1=PendingReview, 2=Approved, 3=Rejected, 4=Hidden (optional in /public-featured)
  rejectReason?: string // varchar(1000) - Reason for rejection
  
  // Financial
  landLeasePrice?: number // decimal(18,2) - VND/m²/năm
  
  // Content
  images?: string // varchar(1000) - Comma-separated URLs
  
  // Dates
  establishedDate?: string // datetime - ISO format
  operationStartDate?: string // datetime - ISO format
  
  // Contact & Management
  investorName?: string // varchar(255)
  managementUnit?: string // varchar(255)
  contactPhone?: string // varchar(50)
  contactEmail?: string // varchar(255)
  website?: string // varchar(500)
  
  // ABP Framework Fields
  extraProperties?: string // longtext - JSON string
  concurrencyStamp?: string // varchar(40)
  
  // ABP Audit Fields
  creationTime?: string // datetime(6) - ISO format (optional in /public-featured)
  creatorId?: string // char(36)
  lastModificationTime?: string // datetime(6)
  lastModifierId?: string // char(36)
  isDeleted?: boolean // tinyint(1) - Soft delete flag (optional in /public-featured)
  deleterId?: string // char(36)
  deletionTime?: string // datetime(6)
  
  // Translations (from iip_industrial_area_translation table)
  translations?: ZoneTranslationDto[]
  currentLanguageName?: string // Name in current language (computed)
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
  status?: number // IndustrialAreaStatus: 0=Pending, 1=Active, 2=UnderConstruction, 3=Planned, 4=Inactive, 5=Closed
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
 * Zone Translation DTO (for multilang support)
 * Matches iip_industrial_area_translation table schema
 */
export interface ZoneTranslationDto {
  id?: string // char(36) - GUID
  industrialAreaId?: string // char(36) - Foreign key
  languageId?: string // char(36) - Foreign key to language table
  languageCode?: string // Computed: 'vi', 'en', 'ja', 'ko', 'zh'
  languageName?: string // Computed: 'Tiếng Việt', 'English', etc.
  
  // Required fields
  name: string // varchar(500) - Zone name in this language
  
  // Optional content fields
  shortDescription?: string // text - Brief description
  fullDescription?: string // longtext - Full HTML description
  addressDetail?: string // varchar(500) - Address in this language
  slug?: string // varchar(255) - URL-friendly slug
  
  // SEO fields
  metaTitle?: string // varchar(255)
  metaDescription?: string // varchar(500)
  metaKeywords?: string // varchar(255)
  
  // Rich content fields (HTML)
  investorInfo?: string // text - Investor information
  infrastructureDetails?: string // text - Infrastructure details
  developmentPlan?: string // text - Development plan
  contactInfo?: string // text - Contact information
  advantages?: string // text - Investment advantages
  investmentPolicy?: string // text - Investment policies
  
  // Audit fields
  creationTime?: string // datetime
  lastModificationTime?: string // datetime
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
