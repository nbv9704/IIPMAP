import {
  IndustrialAreaCardDto,
  IndustrialAreaPublicDetail,
} from "@/types/industrilaArea";
import { baseQuery } from "./../../components/api/index";
import { createApi } from "@reduxjs/toolkit/query/react";

export const industrialAreaApiSlice = createApi({
  reducerPath: "industrialAreaApi",
  baseQuery: baseQuery,
  tagTypes: ["industrialArea"],
  endpoints: (builder) => ({
    getIndustrialArea: builder.query<IndustrialAreaCardDto[], number>({
      query: (count) => ({
        url: `/app/industrial-area-public?count=${count}`,
        method: "GET",
      }),
      providesTags: ["industrialArea"],
    }),
    getIndustrialAreaById: builder.query<IndustrialAreaPublicDetail, string>({
      query: (id) => ({
        url: `/app/industrial-area-public/${id}`,
        method: "GET",
      }),
      providesTags: ["industrialArea"],
    }),
  }),
});

export const { useGetIndustrialAreaQuery, useGetIndustrialAreaByIdQuery } =
  industrialAreaApiSlice;
