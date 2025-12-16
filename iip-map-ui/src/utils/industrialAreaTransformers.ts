/**
 * Transformer utilities for Industrial Area data
 * Converts backend DTOs (IndustrialAreaDto) to frontend types (Zone, ZoneDto)
 */

import {
  IndustrialAreaDto,
  IndustrialAreaStatus as BackendStatus,
  ApprovalStatus as BackendApprovalStatus,
} from "@/types/industrialArea.backend.types";
import {
  Zone,
  ZoneDto,
  ZoneStatus,
  ZoneApprovalStatus,
} from "@/types/zone.types";
import { LanguageCode } from "@/hooks/useLanguage";

/**
 * Convert backend status enum to frontend status enum
 */
export function transformStatus(backendStatus: BackendStatus): ZoneStatus {
  switch (backendStatus) {
    case BackendStatus.Pending:
      return ZoneStatus.DRAFT;
    case BackendStatus.Active:
      return ZoneStatus.ACTIVE;
    case BackendStatus.Inactive:
    case BackendStatus.UnderConstruction:
      return ZoneStatus.INACTIVE;
    default:
      return ZoneStatus.INACTIVE;
  }
}

/**
 * Convert backend approval status to frontend approval status
 */
export function transformApprovalStatus(
  backendApprovalStatus: BackendApprovalStatus
): ZoneApprovalStatus {
  switch (backendApprovalStatus) {
    case BackendApprovalStatus.Pending:
      return ZoneApprovalStatus.PENDING;
    case BackendApprovalStatus.Approved:
      return ZoneApprovalStatus.APPROVED;
    case BackendApprovalStatus.Rejected:
      return ZoneApprovalStatus.REJECTED;
    default:
      return ZoneApprovalStatus.PENDING;
  }
}

/**
 * Get translation for specific language from translations array
 */
function getTranslation(
  dto: IndustrialAreaDto,
  languageCode: LanguageCode = "vi"
) {
  // Try to find translation by language code
  const translation = dto.translations.find(
    (t) => t.languageCode?.toLowerCase() === languageCode.toLowerCase()
  );

  // Fallback to first translation if not found
  return translation || dto.translations[0];
}

/**
 * Determine zone kind (KCN or CCN) from area size
 * KCN (Khu công nghiệp) >= 50 hecta
 * CCN (Cụm công nghiệp) < 50 hecta
 */
function determineZoneKind(totalArea: number): "KCN" | "CCN" {
  return totalArea >= 50 ? "KCN" : "CCN";
}

/**
 * Format price for display
 * Convert from backend format to user-friendly format
 */
function formatPrice(landLeasePrice?: number): string {
  if (!landLeasePrice || landLeasePrice === 0) {
    return "Liên hệ";
  }

  // Assuming backend stores price in VND/m²/năm (thousands)
  // Convert to USD for display (approximate rate: 1 USD = 24,000 VND)
  const usdPrice = landLeasePrice / 24;

  if (usdPrice < 1) {
    return `$${(usdPrice * 1000).toFixed(0)}/1000m²/năm`;
  }

  return `$${usdPrice.toFixed(1)}/m²/năm`;
}

/**
 * Determine land status based on occupancy rate
 */
function getLandStatus(occupancyRate: number): string {
  if (occupancyRate >= 80) return "Ít";
  if (occupancyRate >= 50) return "Còn";
  return "Nhiều";
}

/**
 * Format timeline from dates
 */
function formatTimeline(
  establishedDate?: string,
  operationStartDate?: string
): string | undefined {
  if (operationStartDate) {
    const year = new Date(operationStartDate).getFullYear();
    return `Từ ${year}`;
  }
  if (establishedDate) {
    const year = new Date(establishedDate).getFullYear();
    return `Từ ${year}`;
  }
  return undefined;
}

/**
 * Parse images string to get first image URL
 * Backend stores images as JSON string or comma-separated URLs
 */
function getFirstImage(images?: string): string {
  if (!images) {
    return "/images/zones/default-zone.jpg";
  }

  try {
    // Try parsing as JSON array
    const parsed = JSON.parse(images);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed[0];
    }
  } catch {
    // If not JSON, try comma-separated
    const urls = images.split(",").map((url) => url.trim());
    if (urls.length > 0 && urls[0]) {
      return urls[0];
    }
  }

  return "/images/zones/default-zone.jpg";
}

/**
 * Transform IndustrialAreaDto to Zone (legacy format for backward compatibility)
 * Used by existing components that expect the old Zone interface
 */
export function transformToZone(
  dto: IndustrialAreaDto,
  languageCode: LanguageCode = "vi"
): Zone {
  const translation = getTranslation(dto, languageCode);
  const kind = determineZoneKind(dto.totalArea);

  return {
    code: dto.code,
    name: translation.name,
    address: translation.addressDetail || dto.addressDetail || "",
    province: dto.locationName || "",
    area: `${dto.totalArea.toFixed(1)} ha`,
    price: formatPrice(dto.landLeasePrice),
    priceRaw: dto.landLeasePrice || 0,
    occupancy: Math.round(dto.occupancyRate),
    landStatus: getLandStatus(dto.occupancyRate),
    kind,
    image: getFirstImage(dto.images),
    coordinates: [dto.longitude || 0, dto.latitude || 0] as [number, number],
    timeline: formatTimeline(dto.establishedDate, dto.operationStartDate),
    updatedAt: dto.lastModificationTime || dto.creationTime,

    // New fields from backend
    isActive: dto.isActive,
    approvalStatus: transformApprovalStatus(dto.approvalStatus),
    establishedDate: dto.establishedDate,
    operationStartDate: dto.operationStartDate,
    investorName: dto.investorName,
    managementUnit: dto.managementUnit,
    contactPhone: dto.contactPhone,
    contactEmail: dto.contactEmail,
    website: dto.website,
    content: translation.fullDescription,
    views: 0, // TODO: Add views tracking in backend
  };
}

/**
 * Transform IndustrialAreaDto to ZoneDto (new format)
 * Full transformation with all backend fields
 */
export function transformToZoneDto(dto: IndustrialAreaDto): ZoneDto {
  const kind = determineZoneKind(dto.totalArea);

  return {
    // Core fields
    id: dto.id,
    code: dto.code,
    name: dto.currentLanguageName || dto.translations[0]?.name || "",

    // Status fields
    isActive: dto.isActive,
    status: transformStatus(dto.status),
    approvalStatus: transformApprovalStatus(dto.approvalStatus),
    isDeleted: dto.isDeleted,

    // Location fields
    locationId: dto.locationId,
    address: dto.addressDetail,
    latitude: dto.latitude,
    longitude: dto.longitude,
    coordinates: [dto.longitude || 0, dto.latitude || 0] as [number, number],

    // Area fields
    totalArea: dto.totalArea,
    occupiedArea: dto.occupiedArea,
    vacantArea: dto.vacantArea,
    occupancy: Math.round(dto.occupancyRate),

    // Financial
    landLeasePrice: dto.landLeasePrice,
    price: formatPrice(dto.landLeasePrice),

    // Classification
    kind,
    categoryId: dto.categoryId,
    industryCode: dto.industryCode,

    // Content
    content: dto.translations[0]?.fullDescription,
    images: dto.images,

    // Contact & Management
    investorName: dto.investorName,
    managementUnit: dto.managementUnit,
    contactPhone: dto.contactPhone,
    contactEmail: dto.contactEmail,
    website: dto.website,

    // Dates
    establishedDate: dto.establishedDate,
    operationStartDate: dto.operationStartDate,

    // Audit fields
    creationTime: dto.creationTime,
    creatorId: dto.creatorId,
    lastModificationTime: dto.lastModificationTime,
    lastModifierId: dto.lastModifierId,
    deleterId: dto.deleterId,
    deletionTime: dto.deletionTime,
  };
}

/**
 * Transform array of IndustrialAreaDto to Zone array
 */
export function transformToZones(
  dtos: IndustrialAreaDto[],
  languageCode: LanguageCode = "vi"
): Zone[] {
  return dtos.map((dto) => transformToZone(dto, languageCode));
}

/**
 * Transform array of IndustrialAreaDto to ZoneDto array
 */
export function transformToZoneDtos(dtos: IndustrialAreaDto[]): ZoneDto[] {
  return dtos.map(transformToZoneDto);
}
