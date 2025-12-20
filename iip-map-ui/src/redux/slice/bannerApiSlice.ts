import { baseQuery } from "@/components/api";
import { Banner } from "@/types/banner";
import { createApi } from "@reduxjs/toolkit/query/react";

export const bannerApiSlice = createApi({
  reducerPath: "bannerApi",
  baseQuery: baseQuery,
  tagTypes: ["banner"],
  endpoints: (builder) => ({
    getBanner: builder.query<
      Banner[],
      { Type?: number; LanguageCode?: string }
    >({
      query: ({ Type, LanguageCode }) => ({
        url: `/app/banner-public`,
        method: "GET",
        params: {
          Type,
          LanguageCode,
        },
        
      }),
    //   transformResponse: (res: {data:Banner[]})=>res.data ,
      providesTags:["banner"],
      
    }),
  }),
});
export const { useGetBannerQuery } = bannerApiSlice;
