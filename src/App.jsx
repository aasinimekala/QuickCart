
import React from 'react'
import Home from './Home'
import Veg from './Veg'
import Nonveg from './Nonveg'
import Desserts from './Desserts'
import Cart from './Cart'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { useSelector } from 'react-redux'
import './App.css'
import { FaDoorOpen, FaDrumstickBite, FaHome, FaLeaf, FaShoppingBasket, FaShoppingCart, FaSignInAlt, FaUser } from 'react-icons/fa'
import { GiCakeSlice, GiChickenLeg, GiChickenOven, GiMilkCarton, GiRoastChicken } from 'react-icons/gi'
import Dairy from './Dairy'
import Register from './Register'
import Login from './Login'

function App() {
  let cartItems = useSelector(globalState => globalState.cart)
  let user = JSON.parse(localStorage.getItem("loggedInUser"));
   let logoutLogics = () =>{
     // Remove logged in user
    localStorage.removeItem("loggedInUser");

    // Refresh page
    window.location.reload();
   }
  


  return (
    <BrowserRouter>
      <div className="app-container">

        <nav className="navbar">

          <Link to="/home" className="logo">
            <FaShoppingBasket color="#D66B8C" size={30} /> QuickCart
          </Link>

          <div className="menu">
            <Link to="/home" className="nav-card"> <FaHome color="#0d0202" /> Home</Link>
            <Link to="/veg" className="nav-card"><FaLeaf color="#075b1e" /> Veg</Link>
            <Link to="/nonveg" className="nav-card"><GiChickenOven color="#5e220a"  />  Nonveg</Link>
            <Link to="/desserts" className="nav-card"><GiCakeSlice color="#5e220a"  /> Desserts</Link>
            <Link to="/dairy" className="nav-card"><GiMilkCarton color="#0c0d0d" />Dairy</Link>
        
            <Link to="/cart" className="cart-button"><FaShoppingCart color="#14050c" /> Cart ({cartItems.length}) </Link>
           {/*<Link to="/register" className="nav-card">Register</Link>*/}
             {user ? (
              <>
                <span>Welcome {user.email.substring(0, user.email.indexOf("@"))}</span>
		           <button onClick={logoutLogics}>Logout</button>
               </>
            ): (
            <Link to="/login" className="nav-card"><FaUser color="#14050c" /> Login</Link>
            )}
           
          </div>

        </nav>

        <div className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/veg" element={<Veg />} />
            <Route path="/nonveg" element={<Nonveg />} />
            <Route path="/desserts" element={<Desserts />} />
            <Route path="/dairy" element={<Dairy />}/>
          
            <Route path="/cart" element={<Cart />} />
            <Route path="/register" element={<Register />}/>
            <Route path="/login" element={<Login />} />
            
          </Routes>
        </div>

      </div>
    </BrowserRouter>
  )
}

export default App


           