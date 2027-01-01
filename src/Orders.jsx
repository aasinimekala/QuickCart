
import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import './Orders.css'
import { clearOrders } from './OrdersSlice'

function Orders() {

  // Get orders from Redux store
  let orders = useSelector((state) => state.orders)

  let dispatch = useDispatch()

  // Clear all orders
  let handleClearOrders = () => {
    dispatch(clearOrders())
  }

  return (
    <div className="orders-container">

      <h1>My Orders</h1>
      <p className="orders-subtitle">
        Your QuickCart purchases at one place
      </p>

      {orders.length > 0 && (
        <button
          className="clear-orders-btn"
          onClick={handleClearOrders}
        >
          Clear Orders
        </button>
      )}

      {orders.length === 0 ? (

        <div className="no-orders">
          <div className="no-orders-icon">🛒</div>
          <h2>No orders found!</h2>
          <p>Your purchased items will appear here.</p>
        </div>

      ) : (

        orders.map((order, index) => (

          <div className="order-card" key={order.orderId || index}>

            <div className="order-header">
              <div>
                <h3>Order Details</h3>
                <p className="order-id">
                  Order ID: {order.orderId}
                </p>
              </div>

              <span className="order-status">
                {order.status}
              </span>
            </div>

            <p className="order-date">
              Date: {order.date}
            </p>

            <div className="order-items-section">

              <h3>Purchased Items</h3>

              {order.items.map((item, i) => (
                <div className="ordered-item" key={i}>
                  <span>{item.name}</span>

                  <span>
                    {item.quantity} × ₹{item.price}
                  </span>

                  <strong>
                    ₹{item.quantity * item.price}
                  </strong>
                </div>
              ))}

            </div>

            <div className="order-price-details">

              <div>
                <span>Subtotal</span>
                <strong>₹{order.subtotal}</strong>
              </div>

              {order.coupon && (
                <>
                  <div>
                    <span>Coupon Code</span>
                    <strong>{order.coupon.code}</strong>
                  </div>

                  <div className="order-discount">
                    <span>
                      Coupon Discount ({order.coupon.discountPercentage}%)
                    </span>

                    <strong>
                      - ₹{order.coupon.discountAmount}
                    </strong>
                  </div>
                </>
              )}

              <div>
                <span>Tax (5%)</span>
                <strong>₹{order.tax}</strong>
              </div>

              <div className="order-final-total">
                <span>Total Price</span>
                <strong>₹{order.totalPrice}</strong>
              </div>

            </div>

          </div>

        ))

      )}

    </div>
  )
}

export default Orders

