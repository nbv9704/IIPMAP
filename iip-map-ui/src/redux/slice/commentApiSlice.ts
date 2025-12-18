import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "@/components/api";
import { Comment } from "@/types/comment";

export const commentApiSlice = createApi({
  reducerPath: "commentApi",
  baseQuery,
  tagTypes: ["Comment"],
  endpoints: (builder) => ({
    getCommentsByNewsId: builder.query<Comment[], string>({
      query: (newsId) => `/app/news-public/comments/${newsId}`,
      providesTags: ["Comment"],
    }),
    createComment: builder.mutation<
      void,
      { newsId: string; userName: string; content: string }
    >({
      query: (body) => ({
        url: "/app/news-public/comment",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Comment"],
    }),
  }),
});

export const { useGetCommentsByNewsIdQuery, useCreateCommentMutation } =
  commentApiSlice;
