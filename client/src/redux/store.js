import { configureStore } from "@reduxjs/toolkit";
import assetReducer from "./slices/assetSlice";
import categoryReducer from "./slices/categotySlice";

export const store = configureStore({
  reducer: {
    assets: assetReducer,
    category: categoryReducer,
  },
});
