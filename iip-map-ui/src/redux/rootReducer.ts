import { combineReducers } from "@reduxjs/toolkit";
import { industrialAreaApiSlice } from "./slice/industrialAreaApiSlice";
import { videoApiSlice } from "./slice/videoApiSlice";
import { newsApiSlice } from "./slice/newsApiSlice";
import { menuApiSlice } from "./slice/menuApiSlice";
import { zonesApiSlice } from "./slice/zonesApiSlice";
import { bannerApiSlice } from "./slice/bannerApiSlice";
import { commentApiSlice } from "./slice/commentApiSlice";

export const rootReducer = combineReducers({
    [industrialAreaApiSlice.reducerPath]: industrialAreaApiSlice.reducer,
    [videoApiSlice.reducerPath]: videoApiSlice.reducer,
    [newsApiSlice.reducerPath]: newsApiSlice.reducer,
    [menuApiSlice.reducerPath]: menuApiSlice.reducer,
    [zonesApiSlice.reducerPath]: zonesApiSlice.reducer,
    [bannerApiSlice.reducerPath]: bannerApiSlice.reducer,
    [commentApiSlice.reducerPath]: commentApiSlice.reducer
});