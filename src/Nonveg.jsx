
import React from 'react'
import './Nonveg.css'
import { useDispatch } from 'react-redux'
import { addToCart } from './CartSlice';
import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from 'react-toastify';

function Nonveg() {

  let nonveg = [
    { id: 1, name: 'Chicken Curry Cut', price: 180, quantity: '500 g', image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500' },
    { id: 2, name: 'Chicken Breast', price: 220, quantity: '500 g', image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500' },
    { id: 3, name: 'Chicken Drumsticks', price: 200, quantity: '500 g', image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500' },
    { id: 4, name: 'Chicken Wings', price: 160, quantity: '500 g', image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500' },
    { id: 5, name: 'Boneless Chicken', price: 240, quantity: '500 g', image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500' },
    { id: 6, name: 'Mutton Curry Cut', price: 450, quantity: '500 g', image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500' },
    { id: 7, name: 'Mutton Boneless', price: 520, quantity: '500 g', image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500' },
    { id: 8, name: 'Mutton Keema', price: 480, quantity: '500 g', image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500' },
    { id: 9, name: 'Goat Liver', price: 180, quantity: '250 g', image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500' },
    { id: 10, name: 'Fresh Prawns', price: 250, quantity: '250 g', image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500' },
    { id: 11, name: 'Rohu Fish', price: 160, quantity: '500 g', image: 'https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500' },
    { id: 12, name: 'Katla Fish', price: 180, quantity: '500 g', image: 'https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500' },
    { id: 13, name: 'Salmon Fillet', price: 450, quantity: '250 g', image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500' },
    { id: 14, name: 'Seer Fish', price: 350, quantity: '250 g', image: 'https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500' },
    { id: 15, name: 'Pomfret Fish', price: 300, quantity: '250 g', image: 'https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500' },
    { id: 16, name: 'Fresh Crab', price: 280, quantity: '500 g', image: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=500' },
    { id: 17, name: 'Squid', price: 220, quantity: '250 g', image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500' },
    { id: 18, name: 'Chicken Sausage', price: 150, quantity: '250 g', image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500' },
    { id: 19, name: 'Chicken Seekh Kebab', price: 190, quantity: '250 g', image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500' },
    { id: 20, name: 'Farm Fresh Eggs', price: 70, quantity: '6 pieces', image: 'https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?w=500' }
  ]
    let dispatch = useDispatch();


  return (
    <>
      <div className="nonveg-page">
        <ToastContainer position="top-center" autoClose={2000}/>

        <h2 className="nonveg-title">Shop Non-Veg Products</h2>

        <div className="nonveg-container">

          {nonveg.map((item) => (
            <div className="nonveg-card" key={item.id}>

              <div className="nonveg-image">
                <img src={item.image} alt={item.name} />
              </div>

              <h3>{item.name}</h3>

              <p>{item.quantity}</p>

              <div className="nonveg-bottom">
                <h3>₹{item.price}</h3>
                <button onClick={() => {dispatch(addToCart(item));toast.success(`Item ${item.name} added to cart successfully!`);}}>
                                  AddToCart
                </button>
              </div>

            </div>
          ))}

        </div>

      </div>
    </>
  )
}

export default Nonveg

