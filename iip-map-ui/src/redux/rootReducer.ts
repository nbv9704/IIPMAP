import { combineReducers } from "@reduxjs/toolkit";
import { industrialAreaApiSlice } from "./slice/industrialAreaApiSlice";
import { videoApiSlice } from "./slice/videoApiSlice";
import { newsApiSlice } from "./slice/newsApiSlice";
import { menuApiSlice } from "./slice/menuApiSlice";

export const rootReducer = combineReducers({
    [industrialAreaApiSlice.reducerPath]: industrialAreaApiSlice.reducer,
    [videoApiSlice.reducerPath]: videoApiSlice.reducer,
    [newsApiSlice.reducerPath]: newsApiSlice.reducer,
    [menuApiSlice.reducerPath]: menuApiSlice.reducer
});