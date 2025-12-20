import { useState, useEffect, useMemo } from "react"
import { Zone } from "@/types/zone.types"
import { fetchZones, fetchZoneByCode, FetchZonesParams } from "@/services/zoneService"
import { useLanguage } from "@/hooks/useLanguage"
import {
  useGetIndustrialAreasQuery,
  useGetIndustrialAreaByCodeQuery,
} from "@/redux/slice/industrialAreaApiSlice"
import { transformToZones, transformToZone } from "@/utils/industrialAreaTransformers"
import { ApprovalStatus } from "@/types/industrialArea.backend.types"
import {
  useGetZonesQuery,
  useGetZoneByCodeQuery,
} from "@/redux/slice/zonesApiSlice"
import { transformZonesBackendToFrontend, transformZoneBackendToFrontend } from "@/utils/zoneTransformers"
import { getProvinceId } from "@/constants/provinceMapping"

interface UseZonesOptions {
  province?: string
  kind?: "KCN" | "CCN" | "ALL"
  keyword?: string
  sortBy?: "name" | "price" | "area" | "occupancy"
  order?: "asc" | "desc"
  page?: number
  limit?: number
  enabled?: boolean // Cho phép tắt auto-fetch
  useBackendApi?: boolean // Toggle between backend API and mock data
  minArea?: number // Min area filter (hectares)
  maxArea?: number // Max area filter (hectares)
}

interface UseZonesResult {
  zones: Zone[]
  total: number
  page: number
  totalPages: number
  isLoading: boolean
  error: string | null
  refetch: () => void
}

export function useZones(options: UseZonesOptions = {}): UseZonesResult {
  const {
    province = "",
    kind = "ALL",
    keyword = "",
    sortBy = "name",
    order = "asc",
    page = 1,
    limit = 20,
    enabled = true,
    useBackendApi = true, // Changed to true - use backend by default
    minArea,
    maxArea,
  } = options

  const { currentLang } = useLanguage()

  // ✅ Convert province name to locationId for accurate filtering
  const locationId = province ? getProvinceId(province) : undefined
  
  // Debug: Log province mapping
  useEffect(() => {
    if (province) {
      console.log(`🗺️ [useZones] Province filter: "${province}" → locationId: ${locationId || 'NOT_FOUND'}`);
      if (!locationId) {
        console.warn(`⚠️ [useZones] Province "${province}" not found in PROVINCE_ID_MAP. Please update provinceMapping.ts`);
      }
    }
  }, [province, locationId]);

  // New Zones API query parameters
  const zonesParams = useMemo(() => ({
    skipCount: (page - 1) * limit,
    maxResultCount: limit,
    filter: keyword || undefined,
    locationId: locationId, // ✅ Use locationId (Guid) for accurate filtering
    locationName: locationId ? undefined : province || undefined, // ✅ Fallback to name if ID not found
    isActive: true,
    approvalStatus: 1, // Approved
    sorting: `${sortBy} ${order}`,
    languageCode: currentLang,
    minArea,
    maxArea,
  }), [page, limit, keyword, locationId, province, sortBy, order, currentLang, minArea, maxArea])

  // New Zones API call
  const {
    data: zonesData,
    isLoading: zonesLoading,
    isFetching: zonesFetching,
    error: zonesError,
    refetch: zonesRefetch,
  } = useGetZonesQuery(zonesParams, {
    skip: !enabled || !useBackendApi,
  })

  // Debug: Log API call state
  useEffect(() => {
    if (!enabled || !useBackendApi) return;
    
    console.group("🔄 [useZones] API Call State");
    console.log("Query Params:", zonesParams);
    console.log("Loading:", zonesLoading);
    console.log("Fetching:", zonesFetching);
    console.log("Has Data:", !!zonesData);
    console.log("Has Error:", !!zonesError);
    
    if (zonesData) {
      console.log("✅ API Response:", {
        totalCount: zonesData.totalCount,
        itemsCount: zonesData.items?.length || 0,
      });
      if (zonesData.items && zonesData.items.length > 0) {
        console.log("📦 First Backend Item (raw):", zonesData.items[0]);
      }
    }
    
    if (zonesError) {
      console.error("❌ API Error:", zonesError);
    }
    
    console.groupEnd();
  }, [zonesData, zonesLoading, zonesFetching, zonesError, enabled, useBackendApi, zonesParams]);

  // Transform zones data to Zone format
  const zonesFromApi = useMemo(() => {
    if (!zonesData) return []
    
    console.group("🔄 [useZones] Data Transformation");
    console.log("Backend Items Count:", zonesData.items?.length || 0);
    
    let zones = transformZonesBackendToFrontend(zonesData.items, currentLang as any)
    console.log("After Transform:", zones.length, "zones");
    
    if (zones.length > 0) {
      console.log("📦 First Transformed Zone:", zones[0]);
    }
    
    // Client-side filtering for kind (since backend doesn't have this filter)
    if (kind !== "ALL") {
      const beforeFilter = zones.length;
      zones = zones.filter(z => z.kind === kind)
      console.log(`Filter by kind "${kind}":`, beforeFilter, "→", zones.length, "zones");
    }
    
    console.log("✅ Final Zones Count:", zones.length);
    console.groupEnd();
    
    return zones
  }, [zonesData, currentLang, kind])

  const zonesTotal = zonesData?.totalCount || 0
  const zonesTotalPages = Math.ceil(zonesTotal / limit)

  // Legacy Backend API query parameters (fallback)
  const backendParams = useMemo(() => ({
    skipCount: (page - 1) * limit,
    maxResultCount: limit,
    filter: keyword || undefined,
    isActive: true,
    approvalStatus: ApprovalStatus.Approved,
    sorting: `${sortBy} ${order}`,
  }), [page, limit, keyword, sortBy, order])

  // Legacy Backend API call (fallback)
  const {
    data: backendData,
    isLoading: backendLoading,
    error: backendError,
    refetch: backendRefetch,
  } = useGetIndustrialAreasQuery(backendParams, {
    skip: !enabled || !useBackendApi,
  })

  // Transform backend data to Zone format
  const backendZones = useMemo(() => {
    if (!backendData) return []
    let zones = transformToZones(backendData.items, currentLang)
    
    // Client-side filtering for kind (since backend doesn't have this filter)
    if (kind !== "ALL") {
      zones = zones.filter(z => z.kind === kind)
    }
    
    return zones
  }, [backendData, currentLang, kind])

  const backendTotal = backendData?.totalCount || 0
  const backendTotalPages = Math.ceil(backendTotal / limit)

  // Mock data fallback
  const [zones, setZones] = useState<Zone[]>([])
  const [total, setTotal] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [currentPage, setCurrentPage] = useState(page)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchZonesData = async () => {
    if (!enabled || useBackendApi) return

    setIsLoading(true)
    setError(null)

    try {
      const params: FetchZonesParams = {
        province: province || undefined,
        kind: kind !== "ALL" ? kind : undefined,
        keyword: keyword || undefined,
        sortBy,
        order,
        page,
        limit,
      }

      const data = await fetchZones(params)
      setZones(data.zones)
      setTotal(data.total)
      setTotalPages(data.totalPages)
      setCurrentPage(data.page)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error")
      console.error("Error fetching zones:", err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchZonesData()
  }, [province, kind, keyword, sortBy, order, page, limit, enabled, useBackendApi])

  // Return backend data if using backend API, otherwise return mock data
  if (useBackendApi) {
    // Try new Zones API first, fallback to legacy if no data
    if (zonesData || zonesLoading || zonesFetching) {
      return {
        zones: zonesFromApi,
        total: zonesTotal,
        page,
        totalPages: zonesTotalPages,
        isLoading: zonesLoading || zonesFetching,
        error: zonesError ? "Failed to fetch zones from backend" : null,
        refetch: zonesRefetch,
      }
    }
    
    // Fallback to legacy API
    return {
      zones: backendZones,
      total: backendTotal,
      page,
      totalPages: backendTotalPages,
      isLoading: backendLoading,
      error: backendError ? "Failed to fetch zones from backend" : null,
      refetch: backendRefetch,
    }
  }

  return {
    zones,
    total,
    page: currentPage,
    totalPages,
    isLoading,
    error,
    refetch: fetchZonesData,
  }
}

// Hook để lấy chi tiết 1 zone
export function useZoneDetail(code: string | null, useBackendApi: boolean = true) {
  const { currentLang } = useLanguage()

  // New Zones API call
  const {
    data: zoneDto,
    isLoading: zoneLoading,
    isFetching: zoneFetching,
    error: zoneError,
  } = useGetZoneByCodeQuery(
    { code: code || "", languageCode: currentLang },
    { skip: !code || !useBackendApi }
  )

  // Debug: Log API call state
  useEffect(() => {
    if (!code || !useBackendApi) return;
    
    console.group("🔍 [useZoneDetail] API Call State");
    console.log("Code:", code);
    console.log("Language:", currentLang);
    console.log("Loading:", zoneLoading);
    console.log("Fetching:", zoneFetching);
    console.log("Has Data:", !!zoneDto);
    console.log("Has Error:", !!zoneError);
    
    if (zoneDto) {
      console.log("✅ API Response:", {
        id: zoneDto.id,
        code: zoneDto.code,
        name: zoneDto.name || zoneDto.currentLanguageName,
        hasTranslations: !!zoneDto.translations?.length,
        hasCoordinates: !!(zoneDto.latitude && zoneDto.longitude),
        hasContactInfo: !!(zoneDto.contactEmail || zoneDto.contactPhone),
      });
    }
    
    if (zoneError) {
      console.error("❌ API Error:", zoneError);
    }
    
    console.groupEnd();
  }, [code, currentLang, zoneDto, zoneLoading, zoneFetching, zoneError, useBackendApi]);

  // Transform zone DTO to Zone
  const zoneFromApi = useMemo(() => {
    if (!zoneDto) return null
    
    console.group("🔄 [useZoneDetail] Data Transformation");
    console.log("Backend DTO:", zoneDto);
    
    const transformed = transformZoneBackendToFrontend(zoneDto, currentLang as any);
    
    console.log("✅ Transformed Zone:", {
      code: transformed.code,
      name: transformed.name,
      address: transformed.address,
      province: transformed.province,
      coordinates: transformed.coordinates,
      contactEmail: transformed.contactEmail,
      contactPhone: transformed.contactPhone,
      website: transformed.website,
      investorName: transformed.investorName,
      managementUnit: transformed.managementUnit,
      content: transformed.content?.substring(0, 100) + "...",
    });
    
    console.groupEnd();
    
    return transformed;
  }, [zoneDto, currentLang])

  // Legacy Backend API call (fallback)
  const {
    data: backendDto,
    isLoading: backendLoading,
    error: backendError,
  } = useGetIndustrialAreaByCodeQuery(code || "", {
    skip: !code || !useBackendApi || !!zoneDto, // Skip if new API has data
  })

  // Transform backend DTO to Zone
  const backendZone = useMemo(() => {
    if (!backendDto) return null
    return transformToZone(backendDto, currentLang)
  }, [backendDto, currentLang])

  // Mock data fallback
  const [zone, setZone] = useState<Zone | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!code || useBackendApi) {
      setZone(null)
      return
    }

    const fetchZoneDetail = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const data = await fetchZoneByCode(code)
        setZone(data.zone)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error")
        console.error("Error fetching zone detail:", err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchZoneDetail()
  }, [code, useBackendApi])

  // Return backend data if using backend API, otherwise return mock data
  if (useBackendApi) {
    // Try new Zones API first, fallback to legacy if no data
    if (zoneDto || zoneLoading || zoneFetching) {
      return {
        zone: zoneFromApi,
        isLoading: zoneLoading || zoneFetching,
        error: zoneError ? "Failed to fetch zone detail from backend" : null,
      }
    }
    
    // Fallback to legacy API
    return {
      zone: backendZone,
      isLoading: backendLoading,
      error: backendError ? "Failed to fetch zone detail from backend" : null,
    }
  }

  return { zone, isLoading, error }
}
