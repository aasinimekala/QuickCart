import { createSlice } from "@reduxjs/toolkit";
//create cart slice
let cartSlice = createSlice({
    name: "cart",//name of the slice
    initialState: [], //initial cart state is empty array
    //defines all cart operations
    reducers: {
        addToCart: (state, action) => {
      //check whether product already exists in cart
           let existingItem = state.find( item => item.name === action.payload.name)
      //if product already exists, increase its quantity
            if(existingItem)
            {   existingItem.quantity += 1; 
            }
        //otherwise add new product to cart
            else{
                let finalObject = {...action.payload,quantity:1};
                state.push(finalObject);
            }
        },
        //remove product from cart
        removeFromCart: (state, action) => {
    //find index of selected product
      let itemindex = state.findIndex(
        (item) => item.name === action.payload.name
      );
      //remove product if it exists
      if (itemindex != -1) {
        state.splice(itemindex, 1);
      }
    },
    //increase product quantity
    incrementQuantity: (state, action) => {
      //find product index
  let itemindex = state.findIndex(
    (item) => item.name === action.payload.name
  );
//increase quantity if product exists
  if (itemindex != -1) {
    state[itemindex].quantity++;
  }
},
//decrease product quantity
decrementQuantity: (state, action) => {
  //find product index
  let itemindex = state.findIndex(
    (item) => item.name === action.payload.name
  );
//decrease quantity if product exists
  if (itemindex != -1) {
    state[itemindex].quantity--;
 //remove product when quantity becomes zero
    if (state[itemindex].quantity == 0) {
      state.splice(itemindex, 1);
    }
  }
},
//clear all products from cart
clearCart: (state, action) => {
  state.splice(0, state.length);
}

        
    }
});
//exports all cart actions
export const {addToCart, removeFromCart, incrementQuantity , decrementQuantity , clearCart } = cartSlice.actions; 

//exports cart reducer
export default cartSlice.reducer
