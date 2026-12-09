
import React from 'react'
import Home from './Home'
import Veg from './Veg'
import Nonveg from './Nonveg'
import Desserts from './Desserts'
import Cart from './Cart'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { useSelector } from 'react-redux'
import './App.css'

function App() {
  let cartItems = useSelector(globalState => globalState.cart)

  return (
    <BrowserRouter>
      <div className="app-container">

        <nav className="navbar">

          <Link to="/home" className="logo">
            🛒 QuickCart
          </Link>

          <div className="menu">
            <Link to="/home" className="nav-card">🏠 Home</Link>
            <Link to="/veg" className="nav-card">🥗 Veg</Link>
            <Link to="/nonveg" className="nav-card">🍗 Nonveg</Link>
            <Link to="/desserts" className="nav-card">🍰 Desserts</Link>

            <Link to="/cart" className="cart-button">
              🛒 Cart ({cartItems.length})
            </Link>
          </div>

        </nav>

        <div className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/veg" element={<Veg />} />
            <Route path="/nonveg" element={<Nonveg />} />
            <Route path="/desserts" element={<Desserts />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </div>

      </div>
    </BrowserRouter>
  )
}

export default App


           