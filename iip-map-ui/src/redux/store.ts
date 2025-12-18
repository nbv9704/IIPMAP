import { configureStore } from "@reduxjs/toolkit";
import { rootReducer } from "./rootReducer";
import { industrialAreaApiSlice } from "./slice/industrialAreaApiSlice";
import { videoApiSlice } from "./slice/videoApiSlice";
import { newsApiSlice } from "./slice/newsApiSlice";
import { menuApiSlice } from "./slice/menuApiSlice";
import { bannerApiSlice } from "./slice/bannerApiSlice";
import { commentApiSlice } from "./slice/commentApiSlice";
import { bookingApiSlice } from "./slice/bookingApiSlice";

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      industrialAreaApiSlice.middleware,
      videoApiSlice.middleware,
      newsApiSlice.middleware,
      menuApiSlice.middleware,
      bannerApiSlice.middleware,
      commentApiSlice.middleware,
      bookingApiSlice.middleware
    ),
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
