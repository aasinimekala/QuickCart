
import { createSlice } from "@reduxjs/toolkit";

let OrdersSlice = createSlice({
  name: "orders",

  initialState: [],

  reducers: {

    addOrder: (state, action) => {
      state.push(action.payload);
    },

    clearOrders: () => {
      return [];
    }

  },
});

export let { addOrder, clearOrders } = OrdersSlice.actions;

export default OrdersSlice.reducer;

