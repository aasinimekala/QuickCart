import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./CartSlice";
import cuponReducer from "./couponSlice";

const store = configureStore({
  reducer: {
    cart: cartReducer,
    cuponDetails: cuponReducer,
  },
});

export default store;
