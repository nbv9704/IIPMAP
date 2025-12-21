// ============================================
// ZONES API SLICE - Redux RTK Query
// ============================================

import { baseQuery } from "@/components/api"
import { createApi } from "@reduxjs/toolkit/query/react"
import { ZoneBackendDto, ZoneQueryParams } from "@/types/zone.types"

/**
 * Backend API Response Types
 * Matches ABP Framework PagedResultDto<T>
 */
interface PagedResult<T> {
  items: T[]
  totalCount: number
}

/**
 * Statistics DTO for hero banner
 * Matches IndustrialAreaStatisticsDto from backend
 */
interface ZoneStatisticsDto {
  totalZones: number
  totalArea: number
  totalVacantArea: number
  occupancyRate: number
  totalProvinces: number
  totalKcn: number // Number of KCN (Khu công nghiệp)
  totalCcn: number // Number of CCN (Cụm công nghiệp)
}

/**
 * Backend Query Input (matches ABP PagedAndSortedResultRequestDto)
 */
interface GetZonesInput {
  skipCount?: number
  maxResultCount?: number
  sorting?: string
  filter?: string // Keyword search
  locationId?: string // Province/Location filter (Guid)
  locationName?: string // Province/Location filter (Name) - NEW
  kind?: "KCN" | "CCN"
  isActive?: boolean
  approvalStatus?: number // 0=Pending, 1=Approved, 2=Rejected
  languageCode?: string
  minArea?: number // Min total area filter
  maxArea?: number // Max total area filter
}

/**
 * Zones API Slice
 * Provides RTK Query hooks for fetching zones from backend
 */
export const zonesApiSlice = createApi({
  reducerPath: "zonesApi",
  baseQuery: baseQuery,
  tagTypes: ["Zones", "ZoneDetail"],
  endpoints: (builder) => ({
    /**
     * Get zone statistics for hero banner
     * Endpoint: GET /api/app/industrial-area-public/statistics (PUBLIC - No auth required)
     * Returns aggregated statistics from ALL zones
     */
    getZoneStatistics: builder.query<ZoneStatisticsDto, void>({
      query: () => {
        const url = `/app/industrial-area-public/statistics`;
        console.log("📊 [Zones API] GET Statistics (PUBLIC)", url);
        return {
          url,
          method: "GET",
        };
      },
      transformResponse: (response: any) => {
        console.log("📊 [Zones API] Statistics Response:", response);
        return response;
      },
      transformErrorResponse: (error: any) => {
        console.error("📊 [Zones API] Statistics Error:", error);
        return error;
      },
      providesTags: ["Zones"],
    }),

    /**
     * Get zones list with pagination and filters
     * Endpoint: GET /api/app/industrial-area-public/public-featured (PUBLIC - No auth required)
     * Only returns approved and active zones
     */
    getZones: builder.query<PagedResult<ZoneBackendDto>, GetZonesInput>({
      query: (input) => {
        // Build query parameters
        const params = new URLSearchParams();
        
        params.append('skipCount', (input.skipCount || 0).toString());
        params.append('maxResultCount', (input.maxResultCount || 20).toString());
        
        // ✅ PRIORITY: Send locationId if available (most accurate)
        if (input.locationId) {
          params.append('locationId', input.locationId);
          console.log("🏭 [Zones API] Using locationId filter:", input.locationId);
        }
        // ✅ FALLBACK: Send locationName only if locationId not available
        else if (input.locationName) {
          params.append('locationName', input.locationName);
          console.log("🏭 [Zones API] Using locationName filter (fallback):", input.locationName);
        }
        
        if (input.minArea !== undefined) params.append('minArea', input.minArea.toString());
        if (input.maxArea !== undefined) params.append('maxArea', input.maxArea.toString());
        
        const url = `/app/industrial-area-public/public-featured?${params.toString()}`;
        
        console.log("🏭 [Zones API] GET (PUBLIC)", url);
        console.log("🏭 [Zones API] Filters:", {
          skipCount: input.skipCount || 0,
          maxResultCount: input.maxResultCount || 20,
          locationId: input.locationId,
          locationName: input.locationName,
          minArea: input.minArea,
          maxArea: input.maxArea,
        });
        
        return {
          url,
          method: "GET",
        };
      },
      transformResponse: (response: any) => {
        console.log("🏭 [Zones API] Response:", response);
        
        // Backend now returns PagedResult format
        if (response && typeof response === 'object' && 'items' in response && 'totalCount' in response) {
          console.log("🏭 [Zones API] PagedResult format detected");
          console.log("🏭 [Zones API] Total count:", response.totalCount);
          console.log("🏭 [Zones API] Items count:", response.items?.length || 0);
          if (response.items && response.items.length > 0) {
            console.log("🏭 [Zones API] First item:", response.items[0]);
          }
          return response;
        }
        
        // Fallback: array format (old endpoint)
        if (Array.isArray(response)) {
          const result = {
            items: response,
            totalCount: response.length
          };
          console.log("🏭 [Zones API] Array format - Normalized to PagedResult");
          console.log("🏭 [Zones API] Items count:", response.length);
          if (response.length > 0) {
            console.log("🏭 [Zones API] First item:", response[0]);
          }
          return result;
        }
        
        console.warn("🏭 [Zones API] Unexpected response format:", response);
        return { items: [], totalCount: 0 };
      },
      transformErrorResponse: (error: any) => {
        console.error("🏭 [Zones API] Error:", error);
        console.error("🏭 [Zones API] Error details:", JSON.stringify(error, null, 2));
        return error;
      },
      providesTags: ["Zones"],
    }),

    /**
     * Get zone detail by code
     * Uses /by-code/{code} endpoint - Returns FULL IndustrialAreaDto with ALL 25+ fields
     * 
     * Available fields: id, code, name, slug, addressDetail, totalArea, vacantArea,
     *                   occupiedArea, occupancyRate, landLeasePrice, images, operationStartDate,
     *                   latitude, longitude, contactEmail, contactPhone, website,
     *                   investorName, managementUnit, approvalStatus, isActive, views,
     *                   translations, locationId, locationName, categoryId
     */
    getZoneByCode: builder.query<ZoneBackendDto, { code: string; languageCode?: string }>({
      query: ({ code, languageCode }) => {
        // ✅ Use /by-code/{code} endpoint (now properly exposed with route attributes)
        const url = `/app/industrial-area-public/by-code/${encodeURIComponent(code)}`;
        
        console.log("🏭 [Zones API] GET zone by code (FULL DATA):", url);
        console.log("🏭 [Zones API] Requesting code:", code);
        
        return {
          url,
          method: "GET",
        };
      },
      transformResponse: (response: any, _meta, { code }) => {
        console.log("🏭 [Zones API] ✅ Full zone data received");
        console.log("🏭 [Zones API] Fields available:", Object.keys(response).length);
        console.log("🏭 [Zones API] Zone details:", {
          id: response.id,
          code: response.code,
          name: response.name,
          slug: response.slug,
          hasCoordinates: !!(response.latitude && response.longitude),
          hasContact: !!(response.contactEmail || response.contactPhone),
          hasTranslations: !!response.translations?.length,
          translationsCount: response.translations?.length || 0
        });
        
        // Log key fields for debugging
        if (response.latitude && response.longitude) {
          console.log("🏭 [Zones API] ✅ Coordinates:", response.latitude, response.longitude);
        } else {
          console.warn("🏭 [Zones API] ⚠️ Missing coordinates");
        }
        
        if (response.contactEmail || response.contactPhone) {
          console.log("🏭 [Zones API] ✅ Contact info available");
        } else {
          console.warn("🏭 [Zones API] ⚠️ Missing contact info");
        }
        
        return response;
      },
      transformErrorResponse: (error: any) => {
        console.error("🏭 [Zones API] ❌ Error fetching zone:", error);
        
        // Provide helpful error messages
        if (error.status === 404) {
          console.error("🏭 [Zones API] Zone not found or not publicly available");
        } else if (error.status === 500) {
          console.error("🏭 [Zones API] Server error - check backend logs");
        }
        
        return error;
      },
      providesTags: (_result, _error, { code }) => [{ type: "ZoneDetail", id: code }],
    }),

    /**
     * Get zone detail by ID
     * Endpoint: GET /api/app/industrial-area-public?id={id}
     * PUBLIC endpoint - only returns approved and active zones
     */
    getZoneById: builder.query<ZoneBackendDto, { id: string; languageCode?: string }>({
      query: ({ id, languageCode }) => {
        const params = new URLSearchParams();
        params.append("id", id);
        
        if (languageCode) {
          params.append("LanguageId", languageCode);
        }
        
        const url = `/app/industrial-area-public?${params.toString()}`;
        
        console.log("🏭 [Zones API] GET zone by ID (PUBLIC):", url);
        
        return {
          url,
          method: "GET",
        };
      },
      transformResponse: (response: any) => {
        console.log("🏭 [Zones API] Zone detail response:", response);
        return response;
      },
      transformErrorResponse: (error: any) => {
        console.error("🏭 [Zones API] Error getting zone:", error);
        return error;
      },
      providesTags: (_result, _error, { id }) => [{ type: "ZoneDetail", id }],
    }),

    /**
     * Get GeoJSON data for map
     * Fetches all zones and converts to GeoJSON format client-side
     * Uses PUBLIC endpoint - automatically filters to approved and active zones
     * NOTE: Using public-featured endpoint temporarily
     */
    getZonesGeoJSON: builder.query<any, { languageCode?: string }>({
      query: ({ languageCode }) => {
        // Use public-featured endpoint with correct parameter name
        // Backend expects 'maxResultCount', not 'count'
        const url = `/app/industrial-area-public/public-featured?skipCount=0&maxResultCount=1000`;
        console.log("🏭 [Zones API] GET GeoJSON (PUBLIC):", url);
        console.log("🏭 [Zones API] Requesting 1000 zones for map display");
        
        return {
          url,
          method: "GET",
        };
      },
      transformResponse: (response: any) => {
        console.log("🏭 [Zones API] Raw GeoJSON response:", {
          isArray: Array.isArray(response),
          hasItems: !!response?.items,
          itemsCount: response?.items?.length || (Array.isArray(response) ? response.length : 0),
          totalCount: response?.totalCount,
          responseType: typeof response
        });
        
        // Convert zones to GeoJSON format
        const items = Array.isArray(response) ? response : response?.items || [];
        
        console.log("🏭 [Zones API] Processing", items.length, "zones for GeoJSON conversion");
        
        // Debug: Log first item to see available fields
        if (items.length > 0) {
          console.log("🏭 [Zones API] First item fields:", Object.keys(items[0]));
          console.log("🏭 [Zones API] First item sample:", {
            code: items[0].code,
            name: items[0].name,
            locationName: items[0].locationName,
            kind: items[0].kind,
            coordinates: [items[0].longitude, items[0].latitude]
          });
        }
        
        const geojson = {
          type: "FeatureCollection",
          features: items
            .filter((zone: any) => zone.latitude && zone.longitude) // Only zones with coordinates
            .map((zone: any) => ({
              type: "Feature",
              geometry: {
                type: "Point",
                coordinates: [zone.longitude, zone.latitude]
              },
              properties: {
                id: zone.id,
                code: zone.code,
                name: zone.currentLanguageName || zone.name || zone.code,
                address: zone.addressDetail,
                province: zone.locationName, // Map locationName to province for consistency
                locationName: zone.locationName,
                totalArea: zone.totalArea,
                occupiedArea: zone.occupiedArea,
                vacantArea: zone.vacantArea,
                occupancyRate: zone.occupancyRate,
                landLeasePrice: zone.landLeasePrice,
                status: zone.status,
                approvalStatus: zone.approvalStatus,
                images: zone.images,
                kind: zone.kind, // Add kind for "Show in List" functionality
              }
            }))
        };
        
        console.log("🏭 [Zones API] ✅ Converted to GeoJSON:", geojson.features.length, "features");
        
        if (geojson.features.length < 100) {
          console.warn("🏭 [Zones API] ⚠️ WARNING: Only", geojson.features.length, "zones returned!");
          console.warn("🏭 [Zones API] Expected ~960 zones. Backend may have pagination limit.");
          console.warn("🏭 [Zones API] Check backend GetPublicFeaturedAsync() method for maxResultCount handling");
        } else {
          console.log("🏭 [Zones API] ✅ Good! Received", geojson.features.length, "zones");
        }
        
        return geojson;
      },
      providesTags: ["Zones"],
    }),

    /**
     * Increment zone view count
     * Note: Backend doesn't have public endpoint for this
     * This is a write operation, typically requires authentication
     * For now, we'll skip this or implement client-side tracking
     */
    incrementZoneViewCount: builder.mutation<void, string>({
      query: (id) => {
        console.log("🏭 [Zones API] Increment view count not available in public API:", id);
        // Return a dummy successful response
        return {
          url: "/app/industrial-area-public/public-featured",
          method: "GET",
        };
      },
    }),
  }),
})

// Export hooks for usage in components
export const {
  useGetZoneStatisticsQuery,
  useGetZonesQuery,
  useGetZoneByCodeQuery,
  useGetZoneByIdQuery,
  useGetZonesGeoJSONQuery,
  useIncrementZoneViewCountMutation,
} = zonesApiSlice
