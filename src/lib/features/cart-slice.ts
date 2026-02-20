import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { RootState } from "@/lib/store";

interface CartState {
  items: Record<number, number>;
}

const initialState: CartState = {
  items: {},
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      state.items[id] = (state.items[id] ?? 0) + 1;
    },
    incrementQuantity: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      state.items[id] = (state.items[id] ?? 0) + 1;
    },
    decrementQuantity: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      const current = state.items[id] ?? 0;

      if (current <= 1) {
        delete state.items[id];
        return;
      }

      state.items[id] = current - 1;
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      delete state.items[action.payload];
    },
    clearCart: (state) => {
      state.items = {};
    },
  },
});

export const {
  addToCart,
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export const selectCartCount = (state: RootState) =>
  Object.values(state.cart.items).reduce((sum, qty) => sum + qty, 0);

export const selectCartEntries = (state: RootState) =>
  Object.entries(state.cart.items).map(([id, quantity]) => ({
    productId: Number(id),
    quantity,
  }));

export default cartSlice.reducer;
