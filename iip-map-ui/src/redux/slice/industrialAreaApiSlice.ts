import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "./../../components/api/index";
import {
  IndustrialAreaDto,
  PagedResultDto,
  GetIndustrialAreasInput,
  IndustrialAreaStatus,
  ApprovalStatus,
} from "@/types/industrialArea.backend.types";

/**
 * Redux RTK Query API Slice for Industrial Areas
 * 
 * Backend Endpoints (ABP Framework):
 * - GET  /api/app/industrial-area       - List with pagination
 * - GET  /api/app/industrial-area/{id}  - Get by ID
 * - POST /api/app/industrial-area       - Create (requires auth)
 * - PUT  /api/app/industrial-area/{id}  - Update (requires auth)
 * - DELETE /api/app/industrial-area/{id} - Delete (requires auth)
 */
export const industrialAreaApiSlice = createApi({
  reducerPath: "industrialAreaApi",
  baseQuery: baseQuery,
  tagTypes: ["IndustrialArea"],
  endpoints: (builder) => ({
    /**
     * Get paginated list of industrial areas
     * Endpoint: GET /api/app/industrial-area
     */
    getIndustrialAreas: builder.query<PagedResultDto<IndustrialAreaDto>, GetIndustrialAreasInput>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        
        // Pagination
        if (params.skipCount !== undefined) queryParams.append("skipCount", params.skipCount.toString());
        if (params.maxResultCount !== undefined) queryParams.append("maxResultCount", params.maxResultCount.toString());
        
        // Sorting
        if (params.sorting) queryParams.append("sorting", params.sorting);
        
        // Filtering
        if (params.filter) queryParams.append("filter", params.filter);
        if (params.locationId) queryParams.append("locationId", params.locationId);
        if (params.categoryId) queryParams.append("categoryId", params.categoryId);
        if (params.status !== undefined) queryParams.append("status", params.status.toString());
        if (params.approvalStatus !== undefined) queryParams.append("approvalStatus", params.approvalStatus.toString());
        if (params.isActive !== undefined) queryParams.append("isActive", params.isActive.toString());
        if (params.languageId) queryParams.append("languageId", params.languageId);
        
        return {
          url: `/app/industrial-area?${queryParams.toString()}`,
          method: "GET",
        };
      },
      providesTags: (result) =>
        result
          ? [
              ...result.items.map(({ id }) => ({ type: "IndustrialArea" as const, id })),
              { type: "IndustrialArea", id: "LIST" },
            ]
          : [{ type: "IndustrialArea", id: "LIST" }],
    }),

    /**
     * Get single industrial area by ID
     * Endpoint: GET /api/app/industrial-area/{id}
     */
    getIndustrialAreaById: builder.query<IndustrialAreaDto, string>({
      query: (id) => ({
        url: `/app/industrial-area/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "IndustrialArea", id }],
    }),

    /**
     * Get single industrial area by code (slug)
     * Uses the list endpoint with filter
     */
    getIndustrialAreaByCode: builder.query<IndustrialAreaDto | null, string>({
      query: (code) => ({
        url: `/app/industrial-area?filter=${encodeURIComponent(code)}&maxResultCount=1`,
        method: "GET",
      }),
      transformResponse: (response: PagedResultDto<IndustrialAreaDto>) => {
        return response.items.length > 0 ? response.items[0] : null;
      },
      providesTags: (result) => 
        result ? [{ type: "IndustrialArea", id: result.id }] : [],
    }),

    /**
     * Get featured industrial areas (for homepage)
     * Uses the list endpoint with specific filters
     */
    getFeaturedIndustrialAreas: builder.query<IndustrialAreaDto[], number>({
      query: (top = 10) => ({
        url: `/app/industrial-area?maxResultCount=${top}&isActive=true&approvalStatus=${ApprovalStatus.Approved}&sorting=CreationTime DESC`,
        method: "GET",
      }),
      transformResponse: (response: PagedResultDto<IndustrialAreaDto>) => response.items,
      providesTags: [{ type: "IndustrialArea", id: "FEATURED" }],
    }),
  }),
});

export const {
  useGetIndustrialAreasQuery,
  useGetIndustrialAreaByIdQuery,
  useGetIndustrialAreaByCodeQuery,
  useGetFeaturedIndustrialAreasQuery,
} = industrialAreaApiSlice;