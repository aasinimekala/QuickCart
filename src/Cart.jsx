
import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import './Cart.css'
import { toast, ToastContainer } from 'react-toastify'
import { clearCart, decrementQuantity, incrementQuantity, removeFromCart } from './CartSlice'
import {QRCode} from 'react-qr-code'

function Cart() {

  let cartItems = useSelector((globalState) => globalState.cart)
  let dispatch = useDispatch()

  let grandTotal = cartItems.reduce(
    (total, item) => total + (item.price * item.quantity),
    0
  )
  


  return (
    <div className="cart-container">
      <ToastContainer position="top-right" autoClose={5000} />


      <h1> My Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your Cart is Empty!</h2>
          <p>Add your favourite products to get started.</p>
        </div>
      ) : (

        <>
          <div className="cart-heading">
            <h2>Shopping Items ({cartItems.length})</h2>
          </div>
          <button className="clear-cart-btn" onClick={() => { dispatch(clearCart());toast.success("Cart cleared successfully!"); }}>
             Clear Cart
             </button>

          {cartItems.map((item) => (

            <div className="cart-item" key={item.id}>

              <img
                src={item.image}
                alt={item.name}
                className="cart-image"
              />

              <div className="cart-details">
                <h3>{item.name}</h3>
                <p>Price: ₹{item.price}</p>
                <p>Quantity: {item.quantity}</p>
              </div>
              
              


              <div className="cart-total">
                <h3>₹{item.price * item.quantity}</h3>
                <p>Total Price</p>
              </div>
              <div className="quantity-buttons">
                 <button  className="increment-btn" onClick={() => { dispatch(incrementQuantity(item)); toast.success(`Product ${item.name} quantity increased!`);}}>
                   +
                    </button>
                    <button className="decrement-btn" onClick={() => {dispatch(decrementQuantity(item)); toast.error(`Product ${item.name} quantity decreased!`);}}>
                       -
                       </button>
                    <button className="remove-btn"  onClick={() => {dispatch(removeFromCart(item));toast.error(`Product ${item.name} removed from cart successfully!`);}}>
                    Remove
                   </button>
              </div>
            </div>
             ))}

           

          <div className="grand-total">
            <h2>Grand Total: ₹{grandTotal}</h2>
            <p>Scan Here To Pay Via UPI</p>
            <QRCode value = {`upi://pay?pa=9640785006@ybl&pn=QuickStore&am=${grandTotal.toFixed(2)}&cu=INR`} />
          </div>
        </>

      )}

    </div>
  )
}

export default Cart
