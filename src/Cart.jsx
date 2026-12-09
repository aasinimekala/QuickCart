
import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import './Cart.css'

function Cart() {

  let cartItems = useSelector((globalState) => globalState.cart)
  let dispatch = useDispatch()

  let grandTotal = cartItems.reduce(
    (total, item) => total + (item.price * item.quantity),
    0
  )

  return (
    <div className="cart-container">

      <h1>🛒 My Shopping Cart</h1>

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

              <button
                className="remove-button"
                onClick={() => dispatch(removeFromCart(item.id))}
              >
                Remove
              </button>

            </div>

          ))}

          <div className="grand-total">
            <h2>Grand Total: ₹{grandTotal}</h2>
          </div>
        </>

      )}

    </div>
  )
}

export default Cart
