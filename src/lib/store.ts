import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "./features/cart-slice";
import { storeApi } from "./api/store-api";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    [storeApi.reducerPath]: storeApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(storeApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
