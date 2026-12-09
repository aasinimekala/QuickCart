
import React from 'react'
import './Veg.css'
import { useDispatch } from 'react-redux'
import { addToCart } from './CartSlice'
import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from 'react-toastify';
function Veg() {

  let vegetables = [
    { id: 1, name: 'Fresh Tomatoes', price: 30, quantity: '500 g', image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500' },
    { id: 2, name: 'Fresh Potatoes', price: 25, quantity: '1 kg', image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500' },
    { id: 3, name: 'Red Onions', price: 40, quantity: '1 kg', image: 'https://images.unsplash.com/photo-1508747703725-719777637510?w=500' },
    { id: 4, name: 'Fresh Carrots', price: 35, quantity: '500 g', image: 'https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500' },
    { id: 5, name: 'Green Cabbage', price: 30, quantity: '1 piece', image: 'https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=500' },
    { id: 6, name: 'Cauliflower', price: 40, quantity: '1 piece', image: 'https://images.unsplash.com/photo-1568584711271-0a6c1f7c7b4c?w=500' },
    { id: 7, name: 'Fresh Brinjal', price: 35, quantity: '500 g', image: 'https://images.unsplash.com/photo-1659353888907-9e5d4b9c7f1b?w=500' },
    { id: 8, name: 'Green Chillies', price: 20, quantity: '100 g', image: 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=500' },
    { id: 9, name: 'Fresh Cucumber', price: 25, quantity: '500 g', image: 'https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=500' },
    { id: 10, name: 'Green Capsicum', price: 40, quantity: '500 g', image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=500' },
    { id: 11, name: 'Fresh Broccoli', price: 60, quantity: '1 piece', image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500' },
    { id: 12, name: 'Beetroot', price: 30, quantity: '500 g', image: 'https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=500' },
    { id: 13, name: 'Fresh Radish', price: 25, quantity: '500 g', image: 'https://images.unsplash.com/photo-1597362925123-77861d3fbac7?w=500' },
    { id: 14, name: 'Ladies Finger', price: 35, quantity: '500 g', image: 'https://images.unsplash.com/photo-1425543103986-22abb7d7e8d2?w=500' },
    { id: 15, name: 'Bitter Gourd', price: 30, quantity: '500 g', image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500' },
    { id: 16, name: 'Bottle Gourd', price: 35, quantity: '1 piece', image: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=500' },
    { id: 17, name: 'Fresh Pumpkin', price: 40, quantity: '1 kg', image: 'https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=500' },
    { id: 18, name: 'Fresh Spinach', price: 20, quantity: '1 bunch', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500' },
    { id: 19, name: 'Green Peas', price: 45, quantity: '500 g', image: 'https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=500' },
    { id: 20, name: 'Sweet Corn', price: 35, quantity: '2 pieces', image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=500' }
  ]
  let dispatch = useDispatch();

  return (
    
    <>
    <div className="veg-page">
      <ToastContainer position="top-center" autoClose={2000}/>
      

        <h2 className="veg-title">Shop Fresh Vegetables</h2>

        <div className="veg-container">

          {vegetables.map((item) => (
            <div className="veg-card" key={item.id}>

              <div className="veg-image">
                <img src={item.image} alt={item.name} />
              </div>

              <h3>{item.name}</h3>

              <p>{item.quantity}</p>


              <div className="veg-bottom">
                <h3>₹{item.price}</h3>
                <button onClick={() => {dispatch(addToCart(item));toast.success(`Item ${item.name} added to cart successfullu!`);}}>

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

export default Veg

             