
import { configureStore } from "@reduxjs/toolkit";
import cartReducers from "./CartSlice";
import cuponReducer from "./couponSlice";
import OrdersReducer from "./OrdersSlice";

const store = configureStore({
  reducer: {
    cart: cartReducers,
    cuponDetails: cuponReducer,
    orders: OrdersReducer,
  },
});

export default store;
