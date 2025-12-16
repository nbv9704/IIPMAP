// ============================================
// NEWS API SLICE
// ============================================
// Following VNG004's RTK Query pattern

import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "./../../components/api/index";
import {
  NewsDto,
  NewsCategoryDto,
  NewsCommentDto,
  NewsQueryParams,
  PaginatedNewsResponse,
} from "@/types/news.api.types";

export const newsApiSlice = createApi({
  reducerPath: "newsApi",
  baseQuery: baseQuery,
  tagTypes: ["News", "NewsCategory", "NewsComment"],
  endpoints: (builder) => ({
    // ============================================
    // NEWS ENDPOINTS
    // ============================================

    // Get featured news (for hero banner) - using list endpoint with sorting
    getFeaturedNews: builder.query<NewsDto[], number>({
      query: (top = 3) => ({
        url: `/app/news-public?page=1&pageSize=${top}&sortBy=Latest`,
        method: "GET",
      }),
      transformResponse: (response: PaginatedNewsResponse) => response.items,
      providesTags: ["News"],
    }),

    // Get latest news with pagination
    getLatestNews: builder.query<PaginatedNewsResponse, NewsQueryParams>({
      query: (params) => ({
        url: `/app/news-public`,
        method: "GET",
        params: {
          page: params.page || 1,
          pageSize: params.pageSize || 10,
          keyword: params.search,
          categoryCode: params.category,
          languageCode: params.languageCode || 'vi',
          sortBy: params.sortBy || 'Latest',
        },
      }),
      providesTags: ["News"],
    }),

    // Get most read news - using list endpoint with MostViewed sorting
    getMostReadNews: builder.query<NewsDto[], number>({
      query: (top = 5) => ({
        url: `/app/news-public?page=1&pageSize=${top}&sortBy=MostViewed`,
        method: "GET",
      }),
      transformResponse: (response: PaginatedNewsResponse) => response.items,
      providesTags: ["News"],
    }),

    // Get news by ID
    getNewsById: builder.query<NewsDto, { id: string; languageCode?: string }>({
      query: ({ id, languageCode = 'vi' }) => ({
        url: `/app/news-public/${id}?languageCode=${languageCode}`,
        method: "GET",
      }),
      providesTags: ["News"],
    }),

    // Get news by category
    getNewsByCategory: builder.query<PaginatedNewsResponse, { category: string } & NewsQueryParams>({
      query: ({ category, ...params }) => ({
        url: `/app/news-public`,
        method: "GET",
        params: {
          page: params.page || 1,
          pageSize: params.pageSize || 10,
          categoryCode: category,
          languageCode: params.languageCode || 'vi',
        },
      }),
      providesTags: ["News"],
    }),

    // Get related news
    getRelatedNews: builder.query<NewsDto[], { newsId: string; languageCode?: string; page?: number; pageSize?: number }>({
      query: ({ newsId, languageCode = 'vi', page = 1, pageSize = 3 }) => ({
        url: `/app/news-public/${newsId}/related?languageCode=${languageCode}&page=${page}&pageSize=${pageSize}`,
        method: "GET",
      }),
      providesTags: ["News"],
    }),

    // ============================================
    // CATEGORY ENDPOINTS
    // ============================================

    // Get all categories
    getNewsCategories: builder.query<NewsCategoryDto[], void>({
      query: () => ({
        url: `/app/news-public/categories`,
        method: "GET",
      }),
      providesTags: ["NewsCategory"],
    }),

    // ============================================
    // COMMENT ENDPOINTS
    // ============================================

    // Get comments by news ID
    getNewsComments: builder.query<NewsCommentDto[], string>({
      query: (newsId) => ({
        url: `/app/news-public/comments?newsId=${newsId}`,
        method: "GET",
      }),
      providesTags: ["NewsComment"],
    }),

    // Add comment
    addNewsComment: builder.mutation<void, { newsId: string; userName: string; content: string }>({
      query: (body) => ({
        url: `/app/news-public/comments`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["NewsComment"],
    }),

    // ============================================
    // INTERACTION ENDPOINTS
    // ============================================

    // View news (increment view count)
    viewNews: builder.mutation<void, string>({
      query: (newsId) => ({
        url: `/app/news-public/${newsId}/incrementViewCount`,
        method: "POST",
      }),
      invalidatesTags: ["News"],
    }),
  }),
});

// Export hooks for usage in components
export const {
  // News hooks
  useGetFeaturedNewsQuery,
  useGetLatestNewsQuery,
  useGetMostReadNewsQuery,
  useGetNewsByIdQuery,
  useGetNewsByCategoryQuery,
  useGetRelatedNewsQuery,

  // Category hooks
  useGetNewsCategoriesQuery,

  // Comment hooks
  useGetNewsCommentsQuery,
  useAddNewsCommentMutation,

  // Interaction hooks
  useViewNewsMutation,
} = newsApiSlice;
