import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import './Cart.css'
import { toast, ToastContainer } from 'react-toastify'
import {
  clearCart,
  decrementQuantity,
  incrementQuantity,
  removeFromCart
} from './CartSlice'
import { QRCode } from 'react-qr-code'
import emailjs from "@emailjs/browser"
import Swal from 'sweetalert2'
import confetti from 'canvas-confetti'
import { useNavigate } from 'react-router-dom'
import { applyCupon, resetCoupon } from './couponSlice'
import { getAddressFromLocation } from './LocationService'
import { addOrder } from './OrdersSlice'

import {
  FaShoppingCart,
  FaTrashAlt,
  FaPlus,
  FaMinus,
  FaMapMarkerAlt,
  FaTicketAlt,
  FaReceipt,
  FaQrcode,
  FaEnvelope,
  FaCheckCircle
} from 'react-icons/fa'

function Cart() {

  let cartItems = useSelector((globalState) => globalState.cart)
  let dispatch = useDispatch()
  let navigate = useNavigate()

  let [cupon, setCupon] = useState("")
  const [customerName, setCustomerName] = useState("")
  const [mobile, setMobile] = useState("")
  const [loading, setLoading] = useState(false)
  const [customerEmail, setCustomerEmail] = useState("")

  // Separate delivery address fields
  const [addressFields, setAddressFields] = useState({
    houseNo: "",
    street: "",
    landmark: "",
    city: "",
    state: "",
    pincode: ""
  })

  // Automatically combine address fields with commas
  const address = Object.values(addressFields)
    .filter(value => value.trim() !== "")
    .join(", ")

  const handleAddressChange = (field, value) => {
    setAddressFields(prev => ({
      ...prev,
      [field]: value
    }))
  }

  let {
    code,
    discount: discountPercentage,
    applied,
    message
  } = useSelector((globalState) => globalState.cuponDetails)

  // Reset coupon when cart is empty
  useEffect(() => {
    if (cartItems.length === 0) {
      dispatch(resetCoupon())
      setCupon("")
    }
  }, [cartItems.length, dispatch])

  // Current location
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser.")
      return
    }

    setLoading(true)

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude
        const lng = position.coords.longitude

        try {
          const data = await getAddressFromLocation(lat, lng)
          const locationAddress = data.address || {}

          setAddressFields({
            houseNo: locationAddress.house_number || "",
            street: [
              locationAddress.road || "",
              locationAddress.suburb || locationAddress.neighbourhood || ""
            ].filter(Boolean).join(", "),
            landmark: "",
            city:
              locationAddress.city ||
              locationAddress.town ||
              locationAddress.village ||
              locationAddress.county ||
              "",
            state: locationAddress.state || "",
            pincode: locationAddress.postcode || ""
          })

          toast.success("Current location fetched successfully!")
        } catch (error) {
          toast.error("Unable to fetch address.")
        } finally {
          setLoading(false)
        }
      },
      () => {
        toast.error("Please allow location access.")
        setLoading(false)
      }
    )
  }

  // Price calculations
  let subtotal = cartItems.reduce(
    (total, item) => total + (item.price * item.quantity), 0
  )

  let couponDiscountAmount = (subtotal * discountPercentage) / 100
  let finalAmountAfterCoupon = subtotal - couponDiscountAmount
  let tax = finalAmountAfterCoupon * 0.05
  let grandTotal = finalAmountAfterCoupon + tax

  // Order ID
  let orderId = "QC-" + Math.floor(100000 + Math.random() * 900000)

  const templateParams = {
    order_id: orderId,
    customer_name: customerName,
    mobile: mobile,
    address: address,
    orders: cartItems.map((item) => ({
      name: item.name,
      price: (item.price * item.quantity).toFixed(2),
      units: item.quantity
    })),
    cost: {
      subtotal: subtotal.toFixed(2),
      tax: tax.toFixed(2),
      total: grandTotal.toFixed(2)
    },
    email: customerEmail
  }

  // Checkout
  let handleCheckout = () => {

    if (!customerName.trim() || !mobile.trim() || !address.trim() || !customerEmail.trim()) {
      toast.error("Please fill in all customer and delivery details.")
      return
    }

    if (!/^\d{10}$/.test(mobile)) {
      toast.error("Please enter a valid 10-digit mobile number.")
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
      toast.error("Please enter a valid email address.")
      return
    }

    emailjs.send(
      "service_9u30odd",
      "template_w36wk6s",
      templateParams,
      "9V5WG6cz57n21_vEv"
    )

    .then(() => {

      // Preparing purchase details
      let purchaseDetails = {
        orderId: orderId,
        date: new Date().toLocaleString(),

        customerName: customerName,
        mobile: mobile,
        address: address,
        customerEmail: customerEmail,

        items: [...cartItems],

        subtotal: subtotal.toFixed(2),

        coupon: applied ? {
          code: code,
          discountPercentage: discountPercentage,
          discountAmount: couponDiscountAmount.toFixed(2)
        } : null,

        tax: tax.toFixed(2),

        totalPrice: grandTotal.toFixed(2),

        status: "Order Placed"
      }

      // Adding order details to Redux store
      dispatch(addOrder(purchaseDetails))

      // Clearing cart
      dispatch(clearCart())

      // Order success message
      Swal.fire({
        icon: "success",
        title: "Order Placed!",
        text: `Your order has been placed successfully.\nOrder ID: ${orderId}`,
        confirmButtonText: "OK",
        confirmButtonColor: "#405046",
        showCancelButton: true,
        cancelButtonText: "Close",
        cancelButtonColor: "#B8816D"
      })

      .then((result) => {

        if (result.isConfirmed) {

          const glitter = confetti.shapeFromText({
            text: "✨",
            scalar: 1
          })

          const duration = 5000
          const end = Date.now() + duration

          ;(function frame() {
            confetti({
              particleCount: 8,
              angle: 270,
              spread: 50,
              startVelocity: 5,
              gravity: 0.5,
              origin: {
                x: Math.random(),
                y: 0
              },
              shapes: [glitter],
              scalar: 1.5
            })

            if (Date.now() < end) {
              requestAnimationFrame(frame)
            }
          })()

          let count = 5

          Swal.fire({
            title: "Redirecting to Orders page",
            text: "5",
            confirmButtonColor: "#405046"
          })

          let countdown = setInterval(() => {
            count--

            if (count === 0) {
              clearInterval(countdown)
              Swal.close()
              navigate("/orders")
            } else {
              Swal.update({ text: count.toString() })
            }
          }, 1000)

        }
      })

    })

    .catch((error) => {
      alert("Email sending failed: " + error)
    })
  }

  return (

    <div className="cart-container">

      <ToastContainer position="top-right" autoClose={5000} />

      <div className="container-fluid py-4">

        <h1 className="text-center mb-4 cart-main-title">
          <FaShoppingCart /> My Shopping Cart
        </h1>

        {cartItems.length === 0 ? (

          <div className="empty-cart">
            <h2>Your Cart is Empty!</h2>
            <p>Add your favourite products to get started.</p>
          </div>

        ) : (

          <div className="row g-4">

            {/* LEFT SIDE */}
            <div className="col-lg-6">

              {/* SHOPPING ITEMS */}
              <div className="card quickcart-card p-4 mb-4">

                <div className="cart-heading">
                  <h2>
                    <FaShoppingCart /> Shopping Items
                    <span className="cart-count-badge">{cartItems.length}</span>
                  </h2>
                </div>

                <button
                  className="clear-cart-btn"
                  onClick={() => {
                    dispatch(clearCart())
                    toast.success("Cart cleared successfully!")
                  }}
                >
                  <FaTrashAlt /> Clear Cart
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

                      <button
                        className="increment-btn"
                        onClick={() => {
                          dispatch(incrementQuantity(item))
                          toast.success(`Product ${item.name} quantity increased!`)
                        }}
                      >
                        <FaPlus />
                      </button>

                      <button
                        className="decrement-btn"
                        onClick={() => {
                          dispatch(decrementQuantity(item))
                          toast.error(`Product ${item.name} quantity decreased!`)
                        }}
                      >
                        <FaMinus />
                      </button>

                      <button
                        className="remove-btn"
                        onClick={() => {
                          dispatch(removeFromCart(item))
                          toast.error(`Product ${item.name} removed from cart successfully!`)
                        }}
                      >
                        <FaTrashAlt /> Remove
                      </button>

                    </div>

                  </div>

                ))}

              </div>

              {/* DELIVERY DETAILS */}
              <div className="delivery-details quickcart-card p-4 mb-4">

                <h2>
                  <FaMapMarkerAlt /> Customer Delivery Details
                </h2>

                <label>Customer Name</label>
                <input
                  className="form-control mb-3"
                  type="text"
                  placeholder="Enter your full name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />

                <label>Mobile Number</label>
                <input
                  className="form-control mb-3"
                  type="tel"
                  placeholder="Enter 10 digit mobile number"
                  value={mobile}
                  maxLength="10"
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
                />

                <h3 className="address-subheading">Delivery Address</h3>

                <label>House / Flat Number</label>
                <input
                  className="form-control mb-3"
                  type="text"
                  placeholder="e.g. H.No. 2-4-125"
                  value={addressFields.houseNo}
                  onChange={(e) => handleAddressChange("houseNo", e.target.value)}
                />

                <label>Street / Area</label>
                <input
                  className="form-control mb-3"
                  type="text"
                  placeholder="e.g. Gandhi Nagar"
                  value={addressFields.street}
                  onChange={(e) => handleAddressChange("street", e.target.value)}
                />

                <label>Landmark</label>
                <input
                  className="form-control mb-3"
                  type="text"
                  placeholder="e.g. Near Sai Baba Temple"
                  value={addressFields.landmark}
                  onChange={(e) => handleAddressChange("landmark", e.target.value)}
                />

                <label>City</label>
                <input
                  className="form-control mb-3"
                  type="text"
                  placeholder="Enter your city"
                  value={addressFields.city}
                  onChange={(e) => handleAddressChange("city", e.target.value)}
                />

                <label>State</label>
                <input
                  className="form-control mb-3"
                  type="text"
                  placeholder="Enter your state"
                  value={addressFields.state}
                  onChange={(e) => handleAddressChange("state", e.target.value)}
                />

                <label>PIN Code</label>
                <input
                  className="form-control mb-3"
                  type="text"
                  maxLength="6"
                  placeholder="Enter 6-digit PIN code"
                  value={addressFields.pincode}
                  onChange={(e) => handleAddressChange("pincode", e.target.value.replace(/\D/g, ""))}
                />

                <div className="address-preview">
                  <strong>Final Delivery Address</strong>
                  <p>
                    {address || "Your complete address will appear here."}
                  </p>
                </div>

                <button
                  className="location-btn"
                  onClick={getCurrentLocation}
                  disabled={loading}
                >
                  <FaMapMarkerAlt />
                  {loading ? " Fetching Location..." : " Get Current Location"}
                </button>

              </div>

            </div>

            {/* RIGHT SIDE */}
            <div className="col-lg-6">

              <div className="sticky-top quickcart-sticky">

                {/* ORDER SUMMARY */}
                <div className="grand-total quickcart-card p-4 mb-4">

                  <h2>
                    <FaReceipt /> Order Summary
                  </h2>

                  <div className="summary-row">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toFixed(2)}</span>
                  </div>

                  {applied && (
                    <div className="summary-row discount-row">
                      <span>Coupon Discount ({discountPercentage}%)</span>
                      <span>-₹{couponDiscountAmount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="summary-row">
                    <span>Tax (5%)</span>
                    <span>₹{tax.toFixed(2)}</span>
                  </div>

                  <hr />

                  <div className="summary-row grand-total-row">
                    <span>Grand Total</span>
                    <span>₹{grandTotal.toFixed(2)}</span>
                  </div>

                  {/* COUPON ABOVE QR SCANNER */}
                  <div className="coupon-section coupon-inside-summary">

                    <h2>
                      <FaTicketAlt /> Apply Coupon
                    </h2>

                    <input
                      className="form-control mb-3"
                      type="text"
                      placeholder="Enter coupon code"
                      value={cupon}
                      onChange={(e) => setCupon(e.target.value)}
                    />

                    <button
                      className="quickcart-btn"
                      onClick={() => dispatch(applyCupon(cupon))}
                    >
                      Apply Coupon
                    </button>

                    {applied && (
                      <button
                        className="remove-coupon-btn mt-2"
                        onClick={() => {
                          dispatch(resetCoupon())
                          setCupon("")
                        }}
                      >
                        Remove Coupon
                      </button>
                    )}

                    {message && (
                      <h3 className={applied ? "coupon-success" : "coupon-error"}>
                        {message}
                      </h3>
                    )}

                    {applied && (
                      <div className="coupon-info">
                        <h3><FaCheckCircle /> Coupon Applied: {code}</h3>
                        <p>Discount: {discountPercentage}%</p>
                        <p>Discount Amount: ₹{couponDiscountAmount.toFixed(2)}</p>
                      </div>
                    )}

                  </div>

                  {/* UPI QR CODE */}
                  <div className="qr-payment text-center">

                    <h3>
                      <FaQrcode /> UPI Payment
                    </h3>

                    <p>Scan Here To Pay Via UPI</p>

                    <QRCode
                      value={`upi://pay?pa=9640785006@ybl&pn=QuickStore&am=${grandTotal.toFixed(2)}&cu=INR`}
                      style={{
                        height: "auto",
                        maxWidth: "180px",
                        width: "100%"
                      }}
                    />

                    <span className="payment-badge">
                      Secure UPI Payment
                    </span>

                  </div>

                </div>

                {/* EMAIL AND CHECKOUT */}
                <div className="quickcart-card p-4 mb-4 order-confirmation">

                  <h3>
                    <FaEnvelope /> Order Confirmation
                  </h3>

                  <label>Enter your Gmail</label>

                  <input
                    className="form-control my-3"
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="you@example.com"
                  />

                  <button
                    className="quickcart-btn checkout-btn"
                    onClick={handleCheckout}
                  >
                    <FaCheckCircle /> Confirm & Place Order
                  </button>

                </div>

              </div>

            </div>

          </div>

        )}

      </div>

    </div>
  )
}

export default Cart