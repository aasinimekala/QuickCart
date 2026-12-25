import { configureStore } from "@reduxjs/toolkit";
import cartReducers from "./CartSlice"
//create redux store
const store = configureStore({
//combine all reducers inside the store
    reducer: {
        cart: cartReducers//stores cart reducer under name cart
    }
});
//exportd stores 
export default store;
