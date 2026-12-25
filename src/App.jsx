
import React from 'react'
import Home from './Home'
import Veg from './Veg'
import Nonveg from './Nonveg'
import Desserts from './Desserts'
import Cart from './Cart'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { useSelector } from 'react-redux'
import './App.css'
import { FaHome, FaLeaf, FaShoppingBasket, FaShoppingCart, FaUser } from 'react-icons/fa'
import { GiCakeSlice, GiChickenOven, GiMilkCarton, } from 'react-icons/gi'
import Dairy from './Dairy'
import Register from './Register'
import Login from './Login'
import Orders from './Orders'
//main app component
function App() {
  //getting cart items from redux global state
  let cartItems = useSelector(globalState => globalState.cart)
  //getting logged in user details from local storage
  let user = JSON.parse(localStorage.getItem("loggedInUser"));
  //function to handle logout logic
   let logoutLogics = () =>{
     // Remove logged in user details from local storage
    localStorage.removeItem("loggedInUser");

    //Refresh page
    window.location.reload();
   }
  


  return (
    //BrowserRouter enables navigation between different pages
    <BrowserRouter>
      <div className="app-container">
       {/*Navigation bar*/}
        <nav className="navbar">
        {/*Quickcart logo with link to home page*/}
          <Link to="/home" className="logo">
            <FaShoppingBasket color="#D66B8C" size={30} /> QuickCart
          </Link>
        {/*Navigation menu which contains links to different pages of application*/}
          <div className="menu">
            <Link to="/home" className="nav-card"> <FaHome color="#0d0202" /> Home</Link>
            <Link to="/veg" className="nav-card"><FaLeaf color="#075b1e" /> Veg</Link>
            <Link to="/nonveg" className="nav-card"><GiChickenOven color="#5e220a"  />  Nonveg</Link>
            <Link to="/desserts" className="nav-card"><GiCakeSlice color="#5e220a"  /> Desserts</Link>
            <Link to="/dairy" className="nav-card"><GiMilkCarton color="#0c0d0d" />Dairy</Link>
            <Link to="/cart" className="cart-button"><FaShoppingCart color="#14050c" /> Cart ({cartItems.length}) </Link>
            {/*Registration link is temporarily hidden*/}
           {/*<Link to="/register" className="nav-card">Register</Link>*/}
           {/*checking whether a user is logged in or not*/}
             {user ? (
            
              <>
              {/*if user is logged in display welcome message*/}
                <span>Welcome {user.email.substring(0, user.email.indexOf("@"))}</span>
                {/*logout button*/}
		           <button onClick={logoutLogics}>Logout</button>
              </>
            ): (
            <>
              {/*if user is not logged in, display login link*/}
            <Link to="/login" className="nav-card"><FaUser color="#14050c" /> Login</Link>
            </>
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
            <Route path="/orders" element={<Orders />} />
            <Route path="/register" element={<Register />}/>
            <Route path="/login" element={<Login />} />
            
          </Routes>
        </div>

      </div>
    </BrowserRouter>
  )
}
//exporting app component so it can be used in other files*
export default App


           