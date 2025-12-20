import { baseQuery } from "@/components/api";
import { MenuItem } from "@/types/menu";
import { createApi } from "@reduxjs/toolkit/query/react";

export const menuApiSlice = createApi({
  reducerPath: "menuApi",
  baseQuery: baseQuery,
  tagTypes: ["Menu"],
  endpoints: (builder) => ({
    getMenus: builder.query<
      MenuItem[],
      {
        CategoryType?: number;
        GetChildren?: boolean;
        SortOrder?: number;
        LanguageCode?: string;
      }
    >({
      query: ({ CategoryType, GetChildren, SortOrder, LanguageCode }) => {
        const params = {
          CategoryType,
          GetChildren,
          SortOrder,
          LanguageCode,
        };
        console.log("🔍 Category API Request:", {
          url: `/app/category-public`,
          params,
        });
        return {
          url: `/app/category-public`,
          method: "GET",
          params,
        };
      },
      providesTags: ["Menu"],
      transformResponse: (response: MenuItem[]) => {
        console.log("✅ Category API Response:", response);
        return response;
      },
      transformErrorResponse: (error) => {
        console.error("❌ Category API Error:", error);
        return error;
      },
    }),
  }),
});

export const { useGetMenusQuery } = menuApiSlice;
