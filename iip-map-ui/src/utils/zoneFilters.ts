// ============================================
// ZONE FILTER UTILITIES
// ============================================
// Các hàm tiện ích cho việc filter zones theo area và price

import type { Zone } from "@/types/zone.types"
import { VND_TO_USD_RATE } from "@/constants/mapConstants"

/**
 * Range cho area filter
 */
export interface AreaRange {
  min: number
  max: number | null // null = no upper limit
}

/**
 * Range cho price filter
 */
export interface PriceRange {
  min: number
  max: number | null // null = no upper limit
}

/**
 * Parse area string thành range object
 * 
 * @param areaString - String như "< 50 ha", "50 - 100 ha", "> 1.000 ha"
 * @returns AreaRange object hoặc null nếu không parse được
 * 
 * @example
 * parseAreaRange("50 - 100 ha") // { min: 50, max: 100 }
 * parseAreaRange("> 1.000 ha") // { min: 1000, max: null }
 * parseAreaRange("< 50 ha") // { min: 0, max: 50 }
 */
export function parseAreaRange(areaString: string): AreaRange | null {
  if (!areaString || areaString === "Quy mô") return null

  // Remove "ha" and extra spaces
  const cleaned = areaString.replace(/\s*ha\s*/gi, "").trim()

  // Pattern: "< 50"
  if (cleaned.startsWith("<")) {
    const value = parseFloat(cleaned.substring(1).trim())
    return { min: 0, max: value }
  }

  // Pattern: "> 1.000"
  if (cleaned.startsWith(">")) {
    const value = parseFloat(cleaned.substring(1).replace(/\./g, "").trim())
    return { min: value, max: null }
  }

  // Pattern: "50 - 100"
  if (cleaned.includes("-")) {
    const parts = cleaned.split("-").map((p) => p.trim())
    if (parts.length === 2) {
      const min = parseFloat(parts[0].replace(/\./g, ""))
      const max = parseFloat(parts[1].replace(/\./g, ""))
      return { min, max }
    }
  }

  return null
}

/**
 * Parse price string thành range object
 * 
 * @param priceString - String như "< $2/m²/năm", "$2 - $3/m²/năm", "> $7/m²/năm"
 * @returns PriceRange object hoặc null nếu không parse được
 * 
 * @example
 * parsePriceRange("$2 - $3/m²/năm") // { min: 2, max: 3 }
 * parsePriceRange("> $7/m²/năm") // { min: 7, max: null }
 * parsePriceRange("< $2/m²/năm") // { min: 0, max: 2 }
 */
export function parsePriceRange(priceString: string): PriceRange | null {
  if (!priceString || priceString === "Giá thuê") return null

  // Remove "$", "/m²/năm" and extra spaces
  const cleaned = priceString
    .replace(/\$|\/m²\/năm/gi, "")
    .trim()

  // Pattern: "< 2"
  if (cleaned.startsWith("<")) {
    const value = parseFloat(cleaned.substring(1).trim())
    return { min: 0, max: value }
  }

  // Pattern: "> 7"
  if (cleaned.startsWith(">")) {
    const value = parseFloat(cleaned.substring(1).trim())
    return { min: value, max: null }
  }

  // Pattern: "2 - 3"
  if (cleaned.includes("-")) {
    const parts = cleaned.split("-").map((p) => p.trim())
    if (parts.length === 2) {
      const min = parseFloat(parts[0])
      const max = parseFloat(parts[1])
      return { min, max }
    }
  }

  return null
}

/**
 * Filter zones theo area range
 * 
 * @param zones - Array zones cần filter
 * @param areaString - Area filter string (e.g., "50 - 100 ha")
 * @returns Filtered zones
 * 
 * @example
 * const filtered = filterByArea(allZones, "50 - 100 ha")
 */
export function filterByArea(zones: Zone[], areaString: string): Zone[] {
  const range = parseAreaRange(areaString)
  if (!range) return zones

  return zones.filter((zone) => {
    // Parse zone area (e.g., "75 ha" -> 75)
    const zoneArea = parseFloat(zone.area.replace(/\s*ha\s*/gi, ""))
    if (isNaN(zoneArea)) return false

    // Check if in range
    if (range.max === null) {
      return zoneArea >= range.min
    }
    return zoneArea >= range.min && zoneArea <= range.max
  })
}

/**
 * Filter zones theo price range (USD)
 * 
 * @param zones - Array zones cần filter
 * @param priceString - Price filter string (e.g., "$2 - $3/m²/năm")
 * @returns Filtered zones
 * 
 * @example
 * const filtered = filterByPrice(allZones, "$2 - $3/m²/năm")
 */
export function filterByPrice(zones: Zone[], priceString: string): Zone[] {
  const range = parsePriceRange(priceString)
  if (!range) return zones

  return zones.filter((zone) => {
    // Convert VND to USD
    const zonePriceUSD = zone.priceRaw / VND_TO_USD_RATE
    if (isNaN(zonePriceUSD) || zonePriceUSD === 0) return false

    // Check if in range
    if (range.max === null) {
      // For "> X" filter: price must be strictly greater than X
      return zonePriceUSD > range.min
    }
    
    // For "< X" filter: price must be strictly less than X
    // For "X - Y" filter: price must be >= X and <= Y
    const minCheck = range.min === 0 ? true : zonePriceUSD >= range.min
    const maxCheck = zonePriceUSD < range.max // Changed from <= to < for strict comparison
    
    return minCheck && maxCheck
  })
}

/**
 * Filter zones theo cả area và price
 * 
 * @param zones - Array zones cần filter
 * @param areaString - Area filter string
 * @param priceString - Price filter string
 * @returns Filtered zones
 * 
 * @example
 * const filtered = filterZones(allZones, "50 - 100 ha", "$2 - $3/m²/năm")
 */
export function filterZones(
  zones: Zone[],
  areaString?: string,
  priceString?: string
): Zone[] {
  let filtered = zones

  if (areaString) {
    filtered = filterByArea(filtered, areaString)
  }

  if (priceString) {
    filtered = filterByPrice(filtered, priceString)
  }

  return filtered
}

/**
 * Validate area string format
 * 
 * @param areaString - Area string to validate
 * @returns true nếu format hợp lệ
 * 
 * @example
 * isValidAreaString("50 - 100 ha") // true
 * isValidAreaString("invalid") // false
 */
export function isValidAreaString(areaString: string): boolean {
  return parseAreaRange(areaString) !== null
}

/**
 * Validate price string format
 * 
 * @param priceString - Price string to validate
 * @returns true nếu format hợp lệ
 * 
 * @example
 * isValidPriceString("$2 - $3/m²/năm") // true
 * isValidPriceString("invalid") // false
 */
export function isValidPriceString(priceString: string): boolean {
  return parsePriceRange(priceString) !== null
}
