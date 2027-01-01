
import React from 'react'
import Home from './Home'
import Veg from './Veg'
import Nonveg from './Nonveg'
import Desserts from './Desserts'
import Cart from './Cart'
import { BrowserRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import './App.css'

import {
  FaHome,
  FaLeaf,
  FaShoppingBasket,
  FaShoppingCart,
  FaUser,
  FaSignOutAlt,
  FaClipboardList
} from 'react-icons/fa'

import {
  GiCakeSlice,
  GiChickenOven,
  GiMilkCarton
} from 'react-icons/gi'

import Dairy from './Dairy'
import Register from './Register'
import Login from './Login'
import Orders from './Orders'

function AppContent() {
  const location = useLocation();

  let cartItems = useSelector(globalState => globalState.cart)

  let user = JSON.parse(localStorage.getItem("loggedInUser"))

  let logoutLogics = () => {
    localStorage.removeItem("loggedInUser")
    window.location.reload()
  }

  return (
    <div className="app-container">

      {location.pathname !== '/' && location.pathname !== '/home' && (
        <div className="offer-top-bar">
          <div className="offer-scroll">
            NEW YEAR SPECIAL ✦ GET 25% OFF ✦ USE CODE NY2027 ✦
            FRESH PICKS, HAPPY MOMENTS! 
          </div>
        </div>
      )}

      {/* NAVBAR */}
      <nav className="navbar">

        {/* QUICKCART LOGO */}
        <NavLink to="/home" className="logo">
          <span className="logo-icon">
            <FaShoppingBasket />
          </span>

          <span>
            Quick<span className="logo-highlight">Cart</span>
          </span>
        </NavLink>

        {/* NAVIGATION MENU */}
        <div className="menu">

          <NavLink to="/home" className="nav-card">
            <FaHome />
            Home
          </NavLink>

          <NavLink to="/veg" className="nav-card">
            <FaLeaf />
            Veg
          </NavLink>

          <NavLink to="/nonveg" className="nav-card">
            <GiChickenOven />
            Nonveg
          </NavLink>

          <NavLink to="/desserts" className="nav-card">
            <GiCakeSlice />
            Desserts
          </NavLink>

          <NavLink to="/dairy" className="nav-card">
            <GiMilkCarton />
            Dairy
          </NavLink>

          {/* CART */}
          <NavLink to="/cart" className="nav-card">
            <FaShoppingCart />
            Cart
            <span className="cart-count">{cartItems.length}</span>
          </NavLink>

          {/* ORDERS */}
          <NavLink to="/orders" className="nav-card">
            <FaClipboardList />
            Orders
          </NavLink>

          {/* LOGIN / LOGOUT */}
          {user ? (
            <>
              <span className="welcome-user">
                <FaUser />
                Welcome {user.email.substring(0, user.email.indexOf("@"))}
              </span>

              <button
                className="nav-card logout-button"
                onClick={logoutLogics}
              >
                <FaSignOutAlt />
                Logout
              </button>
            </>
          ) : (

            <NavLink to="/login" className="nav-card">
              <FaUser />
              Login
            </NavLink>

          )}

        </div>

      </nav>

      {/* PAGE CONTENT */}
      <div className="page-content">

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/veg" element={<Veg />} />
          <Route path="/nonveg" element={<Nonveg />} />
          <Route path="/desserts" element={<Desserts />} />
          <Route path="/dairy" element={<Dairy />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Routes>

      </div>

    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App
