import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: {}
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action) => {
      const plant = action.payload;
      if (!state.items[plant.id]) {
        state.items[plant.id] = {
          ...plant,
          quantity: 1
        };
      }
    },
    removeItem: (state, action) => {
      delete state.items[action.payload];
    },
    updateQuantity: (state, action) => {
      const { id, change } = action.payload;
      const item = state.items[id];

      if (!item) {
        return;
      }

      const nextQuantity = item.quantity + change;

      if (nextQuantity <= 0) {
        delete state.items[id];
        return;
      }

      item.quantity = nextQuantity;
    }
  }
});

export const { addItem, removeItem, updateQuantity } = cartSlice.actions;
export default cartSlice.reducer;
