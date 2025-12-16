/**
 * Backend API Types for Industrial Areas
 * Generated from C# DTOs in adminiip backend
 * 
 * Source: adminiip/src/admin.iipmap.Application.Contracts/IndustrialAreas/
 */

// ============================================
// ENUMS (from backend)
// ============================================

export enum IndustrialAreaStatus {
  Pending = 0,
  Active = 1,
  Inactive = 2,
  UnderConstruction = 3,
}

export enum ApprovalStatus {
  Pending = 0,
  Approved = 1,
  Rejected = 2,
}

// ============================================
// TRANSLATION DTO
// ============================================

export interface IndustrialAreaTranslationDto {
  id: string;
  languageId: string;
  languageCode?: string;
  languageName?: string;
  
  // Basic content
  name: string;
  shortDescription?: string;
  fullDescription?: string;
  addressDetail?: string;
  
  // SEO & Metadata
  slug?: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  
  // Additional information
  investorInfo?: string;
  infrastructureDetails?: string;
  developmentPlan?: string;
  contactInfo?: string;
  advantages?: string;
  investmentPolicy?: string;
}

// ============================================
// MAIN DTO (Response from API)
// ============================================

export interface IndustrialAreaDto {
  // ABP Framework fields
  id: string;
  creationTime: string;
  creatorId?: string;
  lastModificationTime?: string;
  lastModifierId?: string;
  isDeleted: boolean;
  deleterId?: string;
  deletionTime?: string;
  
  // Basic information
  code: string;
  isActive: boolean;
  
  // Location
  locationId: string;
  locationName?: string;
  addressDetail?: string;
  latitude?: number;
  longitude?: number;
  
  // Area information
  totalArea: number;
  occupiedArea: number;
  vacantArea: number;
  occupancyRate: number;
  
  // Classification
  categoryId?: string;
  categoryName?: string;
  industryCode?: string;
  
  // Status
  status: IndustrialAreaStatus;
  approvalStatus: ApprovalStatus;
  
  // Infrastructure
  images?: string; // JSON string or comma-separated URLs
  
  // Additional information
  establishedDate?: string;
  operationStartDate?: string;
  investorName?: string;
  managementUnit?: string;
  contactPhone?: string;
  contactEmail?: string;
  website?: string;
  
  // Financial
  landLeasePrice?: number; // VND/m²/năm (thousands)
  
  // Translations
  translations: IndustrialAreaTranslationDto[];
  currentLanguageName?: string; // Helper for current language
}

// ============================================
// CREATE/UPDATE DTO
// ============================================

export interface CreateUpdateIndustrialAreaDto {
  code: string;
  isActive: boolean;
  
  // Location
  locationId: string;
  addressDetail?: string;
  latitude?: number;
  longitude?: number;
  
  // Area information
  totalArea: number;
  occupiedArea: number;
  vacantArea: number;
  
  // Classification
  categoryId?: string;
  industryCode?: string;
  
  // Status
  status: IndustrialAreaStatus;
  approvalStatus: ApprovalStatus;
  
  // Infrastructure
  images?: string;
  
  // Additional information
  establishedDate?: string;
  operationStartDate?: string;
  investorName?: string;
  managementUnit?: string;
  contactPhone?: string;
  contactEmail?: string;
  website?: string;
  
  // Translations (at least one required)
  translations: CreateUpdateIndustrialAreaTranslationDto[];
}

export interface CreateUpdateIndustrialAreaTranslationDto {
  languageId: string;
  name: string;
  shortDescription?: string;
  fullDescription?: string;
  addressDetail?: string;
  slug?: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  investorInfo?: string;
  infrastructureDetails?: string;
  developmentPlan?: string;
  contactInfo?: string;
  advantages?: string;
  investmentPolicy?: string;
}

// ============================================
// API RESPONSE WRAPPERS (ABP Framework)
// ============================================

export interface PagedResultDto<T> {
  items: T[];
  totalCount: number;
}

export interface ListResultDto<T> {
  items: T[];
}

// ============================================
// QUERY PARAMETERS
// ============================================

export interface GetIndustrialAreasInput {
  // Pagination
  skipCount?: number;
  maxResultCount?: number;
  
  // Sorting
  sorting?: string;
  
  // Filtering
  filter?: string;
  locationId?: string;
  categoryId?: string;
  status?: IndustrialAreaStatus;
  approvalStatus?: ApprovalStatus;
  isActive?: boolean;
  
  // Language
  languageId?: string;
}

export interface GetIndustrialAreaInput {
  id: string;
  languageId?: string;
}
