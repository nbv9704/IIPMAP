import { baseQuery } from "@/components/api";
import { BookingItem, CreateBookingPayload } from "@/types/booking";
import { createApi } from "@reduxjs/toolkit/query/react";

export const bookingApiSlice = createApi({
  reducerPath: "bookingApi",
  baseQuery: baseQuery,
  tagTypes: ["Booking"],
  endpoints: (builder) => ({
    getBookingById: builder.query<BookingItem[], { userId?: string }>({
      query: ({ userId }) => ({
        url: `/app/booking-public`,
        method: "GET",
        params: {
          UserId: userId,
        },
      }),
      providesTags: ["Booking"],
    }),
    createBooking: builder.mutation<void,CreateBookingPayload>({
      query: (body) => ({
        url: "/app/booking-public",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Booking"],
    }),
  }),
});
export const { useGetBookingByIdQuery, useCreateBookingMutation } =
  bookingApiSlice;
