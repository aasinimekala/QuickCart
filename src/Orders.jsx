import React from 'react'
import './Orders.css'

function Orders() {

  // Get previous orders from localStorage
  let orders = JSON.parse(localStorage.getItem("orders")) || [];

  let clearOrders = () => {
  localStorage.removeItem("orders");
  window.location.reload();
};

  return (
    <div className="orders-container">

      <h1>My Orders</h1>
      <button onClick={clearOrders}>Clear Orders</button>
      {orders.length === 0 ? (
        <h2>No orders found!</h2>
      ) : (

        orders.map((order, index) => (
          <div className="order-card" key={index}>

            <h3>Order ID: {order.orderId}</h3>

            <p>Date: {order.date}</p>

            {order.items.map((item, i) => (
              <p key={i}>
                {item.name} - {item.quantity} × ₹{item.price}
              </p>
            ))}

            <h3>Total: ₹{order.total}</h3>

            <p>Order Status: {order.status}</p>

          </div>
        ))

      )}

    </div>
  )
}

export default Orders