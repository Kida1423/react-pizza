import { configureStore } from "@reduxjs/toolkit";
import { filterReducer } from "./slices/filterslice";

export const store = configureStore({
    reducer: {
        filter: filterReducer,
    }
})