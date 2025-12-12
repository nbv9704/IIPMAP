import { baseQuery } from "@/components/api";
import { GetNewsInput, News, NewsDetail, PagedResult } from "@/types/new";
import { createApi } from "@reduxjs/toolkit/query/react";

export const newsApiSlice = createApi({
  reducerPath: "newsApi",
  baseQuery: baseQuery,
  tagTypes: ["News", "NewsCategory", "NewsComment"],
  endpoints: (builder) => ({
    getNews: builder.query<PagedResult<News>, GetNewsInput>({
      query: (input) => ({
        url: "/app/news-public",
        method: "GET",
        params: {
          page: input.page ?? 1,
          pageSize: input.pageSize,
          languageCode: input.languageCode,
          categoryCode: input.categoryCode,
          keyword: input.keyword,
        },
      }),
      providesTags: ["News"],
    }),

    getNewsDetail: builder.query<
      NewsDetail,
      { id: string; languageCode?: string }
    >({
      query: ({ id, languageCode }) => ({
        url: `/app/news-public/${id}`,
        method: "GET",
        params: { languageCode },
      }),
      providesTags: ["News"],
    }),
    getNewsDetailByCode: builder.query<
      NewsDetail,
      { code: string; languageCode?: string }
    >({
      query: ({ code, languageCode }) => ({
        url: `/app/news-public/by-code`,
        method: "GET",
        params: { code, languageCode },
      }),
      providesTags: ["News"],
    }),
    getRelatedNews: builder.query<
      News[],
      { id: string; page?: number; pageSize?: number; languageCode?: string }
    >({
      query: ({ id, page = 1, pageSize, languageCode }) => ({
        url: `/app/news-public/${id}/related`,
        method: "GET",
        params: {
          page,
          pageSize,
          languageCode,
        },
      }),
    }),
    incrementViewCount: builder.mutation<void, string>({
      query: (id) => ({
        url: `/app/news-public/${id}/increment-view-count`,
        method: "POST",
      }),
    }),
  }),
});

export const {
  // News hooks
  useGetRelatedNewsQuery,
  useGetNewsQuery,
  useGetNewsDetailByCodeQuery,
  useGetNewsDetailQuery,
  useIncrementViewCountMutation,
} = newsApiSlice;
