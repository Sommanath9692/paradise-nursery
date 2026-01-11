import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addToCart: (state, action) => {
      state.push({ ...action.payload, quantity: 1 });
    },
    increaseQty: (state, action) => {
      const item = state.find(i => i.id === action.payload);
      item.quantity++;
    },
    decreaseQty: (state, action) => {
      const item = state.find(i => i.id === action.payload);
      if (item.quantity > 1) item.quantity--;
    }
  }
});

export const { addToCart, increaseQty, decreaseQty } = cartSlice.actions;
export default cartSlice.reducer;