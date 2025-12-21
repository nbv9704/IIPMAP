/**
 * Transformer utilities for Zone data
 * Converts backend DTOs (ZoneBackendDto) to frontend types (Zone)
 */

import { ZoneBackendDto, Zone, ZoneApprovalStatus } from "@/types/zone.types";
import { LanguageCode } from "@/hooks/useLanguage";

/**
 * Get translation for specific language from translations array
 */
function getTranslation(
  dto: ZoneBackendDto,
  languageCode: LanguageCode = "vi"
) {
  if (!dto.translations || dto.translations.length === 0) {
    return null;
  }
  
  const translation = dto.translations.find(
    (t) => t.languageCode?.toLowerCase() === languageCode.toLowerCase()
  );
  return translation || dto.translations[0];
}

/**
 * Determine zone kind (KCN or CCN) from category name or zone name
 * KCN = "khu-cong-nghiep" (Khu công nghiệp)
 * CCN = "cum-cong-nghiệp" (Cụm công nghiệp)
 * 
 * @param categoryName - Category name from standard endpoint (e.g., "khu-cong-nghiep")
 * @param zoneName - Zone name from /public-featured endpoint (e.g., "CỤM CÔNG NGHIỆP TÂN THỊNH")
 */
function determineZoneKind(categoryName?: string, zoneName?: string): "KCN" | "CCN" {
  // Try categoryName first (from standard endpoint)
  if (categoryName) {
    const normalized = categoryName.toLowerCase().trim();
    if (normalized.includes("cum") || 
        normalized.includes("cụm") || 
        normalized.includes("ccn")) {
      return "CCN";
    }
    if (normalized.includes("khu") || normalized.includes("kcn")) {
      return "KCN";
    }
  }
  
  // Fallback to zoneName (from /public-featured endpoint)
  if (zoneName) {
    const normalized = zoneName.toLowerCase().trim();
    if (normalized.includes("cụm công nghiệp") || 
        normalized.includes("cum cong nghiep") ||
        normalized.includes("ccn")) {
      return "CCN";
    }
    if (normalized.includes("khu công nghiệp") || 
        normalized.includes("khu cong nghiep") ||
        normalized.includes("kcn")) {
      return "KCN";
    }
  }
  
  // Default to KCN if no match
  return "KCN";
}

/**
 * Calculate occupancy rate from areas
 */
function calculateOccupancyRate(occupiedArea: number, totalArea: number): number {
  if (totalArea === 0) return 0;
  return Math.round((occupiedArea / totalArea) * 100);
}

/**
 * Format price for display
 * Note: landLeasePrice is already in USD (not VND), so no conversion needed
 */
function formatPrice(landLeasePrice?: number): string {
  if (!landLeasePrice || landLeasePrice === 0) {
    return "Liên hệ";
  }

  // Price is already in USD, format without "/năm" suffix
  if (landLeasePrice < 1) {
    return `$${(landLeasePrice * 1000).toFixed(0)}/1000m²`;
  }

  return `$${landLeasePrice.toFixed(1)}/m²`;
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
 */
function getFirstImage(images?: string): string {
  if (!images) {
    return "/images/zones/default-zone.jpg";
  }

  let imageUrl = "";
  
  try {
    const parsed = JSON.parse(images);
    if (Array.isArray(parsed) && parsed.length > 0) {
      imageUrl = parsed[0];
    }
  } catch {
    const urls = images.split(",").map((url) => url.trim());
    if (urls.length > 0 && urls[0]) {
      imageUrl = urls[0];
    }
  }

  if (!imageUrl) {
    return "/images/zones/default-zone.jpg";
  }

  // If already absolute URL, return as is
  if (imageUrl.startsWith("http://") || imageUrl.startsWith("https://") || imageUrl.startsWith("/")) {
    return imageUrl;
  }

  // Otherwise, prepend base URL from env
  const baseUrl = process.env.NEXT_PUBLIC_IMG_BASE_URL || "https://api.iipvietnam.vn/files";
  return `${baseUrl}/${imageUrl}`;
}

/**
 * Transform ZoneBackendDto to Zone (frontend format)
 */
export function transformZoneBackendToFrontend(
  dto: ZoneBackendDto,
  languageCode: LanguageCode = "vi"
): Zone {
  const translation = getTranslation(dto, languageCode);
  
  // Determine kind from categoryName (standard endpoint) or name (/public-featured endpoint)
  const kind = determineZoneKind(dto.categoryName, dto.name);
  
  // Debug: Log name resolution
  console.log(`[Transformer] Zone ${dto.id}:`, {
    name: dto.name, // From /public-featured endpoint
    slug: dto.slug, // From /public-featured endpoint
    code: dto.code, // From standard endpoint
    categoryName: dto.categoryName, // From standard endpoint
    detectedKind: kind,
    currentLanguageName: dto.currentLanguageName, // From standard endpoint
    translationName: translation?.name, // From standard endpoint
    hasTranslations: !!dto.translations?.length,
  });
  
  // Priority: name (from /public-featured) > currentLanguageName > translation?.name > code > slug > id
  const name = dto.name || dto.currentLanguageName || translation?.name || dto.code || dto.slug || dto.id;
  const code = dto.code || dto.slug || dto.id; // Use slug or id as fallback for code
  const address = translation?.addressDetail || dto.addressDetail || "";
  
  // Content priority: fullDescription > content field > name (fallback)
  const content = translation?.fullDescription || 
                  (dto as any).content || 
                  dto.currentLanguageName || 
                  translation?.name || 
                  dto.name || 
                  "";
  
  // Calculate occupancy if not provided
  const occupancy = dto.occupancyRate || calculateOccupancyRate(dto.occupiedArea || 0, dto.totalArea);

  // Debug: Log coordinates
  const hasCoordinates = !!(dto.latitude && dto.longitude);
  if (!hasCoordinates) {
    console.warn(`⚠️ [Transformer] Zone ${dto.id} missing coordinates`);
  }

  return {
    code,
    name,
    address,
    province: dto.locationName || "",
    area: `${dto.totalArea.toFixed(1)} ha`,
    price: formatPrice(dto.landLeasePrice),
    priceRaw: dto.landLeasePrice || 0,
    occupancy,
    landStatus: getLandStatus(occupancy),
    kind,
    image: getFirstImage(dto.images),
    coordinates: [dto.longitude || 0, dto.latitude || 0] as [number, number],
    timeline: formatTimeline(dto.establishedDate, dto.operationStartDate),
    updatedAt: dto.lastModificationTime || dto.creationTime || new Date().toISOString(),

    // Additional fields from backend
    isActive: dto.isActive ?? true, // Default to true if not provided
    status: dto.status ?? 1, // IndustrialAreaStatus: Default to Active (1)
    approvalStatus: (dto.approvalStatus ?? 1) as ZoneApprovalStatus, // Default to Approved
    establishedDate: dto.establishedDate,
    operationStartDate: dto.operationStartDate,
    investorName: dto.investorName,
    managementUnit: dto.managementUnit,
    contactPhone: dto.contactPhone,
    contactEmail: dto.contactEmail,
    website: dto.website,
    content,
    views: 0,
  };
}

/**
 * Transform array of ZoneBackendDto to Zone array
 */
export function transformZonesBackendToFrontend(
  dtos: ZoneBackendDto[],
  languageCode: LanguageCode = "vi"
): Zone[] {
  console.group("🔄 [Transformer] transformZonesBackendToFrontend");
  console.log("Input:", dtos.length, "DTOs");
  console.log("Language:", languageCode);
  
  if (dtos.length > 0) {
    console.log("📦 First DTO (backend format):", {
      code: dtos[0].code,
      currentLanguageName: dtos[0].currentLanguageName,
      totalArea: dtos[0].totalArea,
      locationName: dtos[0].locationName,
      translations: dtos[0].translations?.length || 0,
    });
  }
  
  const zones = dtos.map((dto) => transformZoneBackendToFrontend(dto, languageCode));
  
  console.log("✅ Output:", zones.length, "Zones");
  if (zones.length > 0) {
    console.log("📦 First Zone (frontend format):", {
      code: zones[0].code,
      name: zones[0].name,
      area: zones[0].area,
      price: zones[0].price,
      kind: zones[0].kind,
      province: zones[0].province,
    });
  }
  
  console.groupEnd();
  
  return zones;
}
