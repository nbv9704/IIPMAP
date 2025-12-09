import { baseQuery } from "@/components/api";
import { MenuApiResponse, MenuItem } from "@/types/menu";
import { createApi } from "@reduxjs/toolkit/query/react";

export const menuApiSlice = createApi({
  reducerPath: "menuApi",
  baseQuery: baseQuery,
  tagTypes: ["Menu"],
  endpoints: (builder) => ({
    getMenus: builder.query<MenuApiResponse, void>({
      query: () => `/app/category`,
      providesTags: ["Menu"],
    }),

    getMenuById: builder.query<MenuItem, string>({
      query: (id) => `/category/${id}`,
      providesTags: ["Menu"],
    }),
  }),
});

export const { useGetMenusQuery, useGetMenuByIdQuery } = menuApiSlice;
