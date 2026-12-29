
import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import './Cart.css'
import { toast, ToastContainer } from 'react-toastify'
import { clearCart, decrementQuantity, incrementQuantity, removeFromCart } from './CartSlice'
import {QRCode} from 'react-qr-code'
import emailjs from "@emailjs/browser";
import Swal from 'sweetalert2'
import confetti from 'canvas-confetti'
import { useNavigate } from 'react-router-dom'
import { applyCupon, resetCoupon } from './couponSlice'
//creates cart components
function Cart() {
//get cart items from redux store
  let cartItems = useSelector((globalState) => globalState.cart)
//create dispatch to send actions to redux
  let dispatch = useDispatch()
  let navigate = useNavigate()
  let [cupon, setCupon] = useState("");
  const [time, setTime] = useState(600);
  let { code, discount: discountPercentage, applied, message } = useSelector(
  (globalState) => globalState.cuponDetails
);
useEffect(() => {
  if (cartItems.length === 0) {
    dispatch(resetCoupon());
    setCupon("");
  }
}, [cartItems.length, dispatch]);
useEffect(() => {
  if (applied === false) {
    return;
  }

  const timer = setInterval(() => {
    setTime((prev) => {
      if (prev <= 1) {
        clearInterval(timer);
        dispatch(resetCoupon());
        return 0;
      }

      return prev - 1;
    });
  }, 1000);

  return () => clearInterval(timer);
}, [applied, dispatch]);



  
// Calculate subtotal (amount before discount and tax)
 let subtotal = cartItems.reduce(
  (total, item) => total + (item.price * item.quantity), 0
);
// Coupon discount
let couponDiscountAmount = (subtotal * discountPercentage) / 100;

// Amount after coupon discount
let finalAmountAfterCoupon = subtotal - couponDiscountAmount;

// Existing 5% tax
let tax = finalAmountAfterCoupon * 0.05;

// Final amount
let grandTotal = finalAmountAfterCoupon + tax;
// Create state to store customer email
const [customerEmail, setCustomerEmail] = useState("");
let orderId = "QC-" + Math.floor(100000 + Math.random() * 900000);
  const templateParams = {
      order_id: orderId,
      orders: cartItems.map((item) => ({
      name: item.name,
      price: (item.price * item.quantity).toFixed(2),
      units: item.quantity,
    })),
    cost: {
      subtotal: subtotal.toFixed(2),
      tax: tax.toFixed(2),   
      total: grandTotal.toFixed(2),
    },
    email: customerEmail,
  };

 let handleCheckout = () => {
  
    emailjs
      .send(
        "service_9u30odd",
        "template_w36wk6s",
        templateParams,
        "9V5WG6cz57n21_vEv",
      )
      .then(() => {
        let oldOrders = JSON.parse(localStorage.getItem("orders")) || [];

       let newOrder = {
        orderId: orderId,
        date: new Date().toLocaleString(),
        items: cartItems,
        total: grandTotal.toFixed(2),
        status: "Order Placed"
};

        localStorage.setItem("orders", JSON.stringify([...oldOrders, newOrder]));
        Swal.fire({
         icon: "success",
         title: "✅ Order Placed!",
          text: `Your order has been placed successfully.\nOrder ID: ${orderId}`,

	       showConfirmButton: true,
	       confirmButtonText: "OK",
	       confirmButtonColor: "#127d14", 
	  
	       showCancelButton: true,
         cancelButtonText: "Close",
         cancelButtonColor: "#ef4444", 

	      
         }).then((result) => {
          if (result.isConfirmed) {
          // Golden Glitter Rain
          const glitter = confetti.shapeFromText({
          text: "✨",
          scalar: 1
        });

        const duration = 5 * 1000;
        const end = Date.now() + duration;

      (function frame() {
       confetti({
          particleCount: 8,
          angle: 270,
          spread: 50,
          startVelocity: 5,
          gravity: 0.5,
   origin: {
      x:  Math.random(),
      y: 0
    },
    shapes: [glitter],
    scalar: 1.5
  });

  if (Date.now() < end) {
    requestAnimationFrame(frame);
  }
})();
let count = 5;

Swal.fire({
  title: "Redirecting to Orders page",
  text: "5"
});

let countdown = setInterval(() => {
  count--;
  if (count === 0) {
    clearInterval(countdown);
    Swal.close();
    navigate("/orders");
  } else {
    Swal.update({ text: count.toString() });
  }
}, 1000);
          
}
  });
})
       
  .catch((error) => {alert("❌ Email sending failed:", error);

  });
 };
  return (
    <div className="cart-container">
      <ToastContainer position="top-right" autoClose={5000} />
      <h1> My Shopping Cart</h1>
{/*checks whether the cart is empty*/}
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
    {/*clear all products from cart*/}
          <button className="clear-cart-btn" onClick={() => { dispatch(clearCart());toast.success("Cart cleared successfully!"); }}>
             Clear Cart
             </button>
     {/*displays each cart product using map*/}
          {cartItems.map((item) => (

            <div className="cart-item" key={item.id}>
    
              <img
                src={item.image}
                alt={item.name}
                className="cart-image"
              />
       {/*displays product details*/}
              <div className="cart-details">
                <h3>{item.name}</h3>
                <p>Price: ₹{item.price}</p>
                <p>Quantity: {item.quantity}</p>
              </div>
        {/*displays total price of individual product*/}
              <div className="cart-total">
                <h3>₹{item.price * item.quantity}</h3>
                <p>Total Price</p>
              </div>
      {/*quantity and remove button*/}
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
             <div className="coupon-section">
             <input
             type="text" placeholder="Enter coupon" value={cupon} onChange={(e) => setCupon(e.target.value)}/>

             <button onClick={() => dispatch(applyCupon(cupon))}>
             Apply Coupon
             </button>
             {applied && (
             <button onClick={() => {dispatch(resetCoupon());setCupon("");}}>
             Remove Coupon
             </button>
             )}
             {message && (
             <h3 style={{ color: applied ? "purple" : "red" }}>
              {message}
             </h3>
             )}
             {applied === true && time > 0 && (
              <p>
                Coupon expires in: {Math.floor(time / 60)}:
                {(time % 60).toString().padStart(2, "0")}
              </p>
              )}
             {applied && (
             <div>
              <h3>Coupon Code: {code}</h3>
              <h3>Coupon Discount: {discountPercentage}%</h3>
              <h3>Coupon Discount Amount: ₹{couponDiscountAmount.toFixed(2)}</h3>
             </div>
            )}
           </div>
          
    {/*displays grandtotal and qr code*/}
          <div className="grand-total">
             
  <h2>Order Summary</h2>

  <h3>Subtotal: ₹{subtotal.toFixed(2)}</h3>


  {applied && (
    <>
      <h3>Coupon ({discountPercentage}%): -₹{couponDiscountAmount.toFixed(2)}</h3>
     
    </>
  )}

  <h3>Tax (5%): ₹{tax.toFixed(2)}</h3>

  <h2>Grand Total: ₹{grandTotal.toFixed(2)}</h2>

              <p>Scan Here To Pay Via UPI</p>
              <QRCode value={`upi://pay?pa=9640785006@ybl&pn=QuickStore&am=${grandTotal.toFixed(2)}&cu=INR`} />
          </div>
          

          <div>
        <label>  Enter your Gmail to receive order confirmation </label>
        <input
          type="email"
          value={customerEmail}
          onChange={(e) => setCustomerEmail(e.target.value)}
          placeholder="you@example.com"
        />
      </div>
      
      <button onClick={handleCheckout}> Confirm & Place Order</button>
      <button onClick={Notification}>Notify!</button>
     

        </>

      )}

    </div>
  );
}
//exports cart component
export default Cart

