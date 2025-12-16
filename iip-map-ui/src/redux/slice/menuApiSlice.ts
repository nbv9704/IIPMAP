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
      query: ({ CategoryType, GetChildren, SortOrder, LanguageCode }) => ({
        url: `/app/category-public`,
        method: "GET",
        params: {
          CategoryType,
          GetChildren,
          SortOrder,
          LanguageCode,
        },
      }),
      providesTags: ["Menu"],
    }),
  }),
});

export const { useGetMenusQuery } = menuApiSlice;
