
import React from 'react'
import './Veg.css'
import { useDispatch } from 'react-redux'
import { addToCart } from './CartSlice'
import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from 'react-toastify';
//creates veg component 
function Veg() {
//stores all vegetable details in an array
  let vegetables = [
    { id: 1, name: 'Fresh Tomatoes', price: 30, quantity: '500 g', image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500' },
    { id: 2, name: 'Fresh Potatoes', price: 25, quantity: '1 kg', image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500' },
    { id: 3, name: 'Red Onions', price: 40, quantity: '1 kg', image: 'https://images.unsplash.com/photo-1508747703725-719777637510?w=500' },
    { id: 4, name: 'Fresh Carrots', price: 35, quantity: '500 g', image: 'https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500' },
    { id: 5, name: 'Green Cabbage', price: 30, quantity: '1 piece', image: 'https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=500' },
    { id: 6, name: 'Cauliflower', price: 40, quantity: '1 piece', image: '/images/cauliflower.png' },
    { id: 7, name: 'Fresh Brinjal', price: 35, quantity: '500 g', image: '/images/brinjal.png' },
    { id: 8, name: 'Green Chillies', price: 20, quantity: '100 g', image: 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=500' },
    { id: 9, name: 'Fresh Cucumber', price: 25, quantity: '500 g', image: 'https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=500' },
    { id: 10, name: 'Green Capsicum', price: 40, quantity: '500 g', image: '/images/capsicum.png' },
    { id: 11, name: 'Fresh Broccoli', price: 60, quantity: '1 piece', image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500' },
    { id: 12, name: 'Beetroot', price: 30, quantity: '500 g', image: '/images/beetroot.png' },
    { id: 13, name: 'Fresh Radish', price: 25, quantity: '500 g', image: '/images/radish.png' },
    { id: 14, name: 'Ladies Finger', price: 35, quantity: '500 g', image: 'https://images.unsplash.com/photo-1425543103986-22abb7d7e8d2?w=500' },
    { id: 15, name: 'Bitter Gourd', price: 30, quantity: '500 g', image: '/images/bitterguard.png' },
    { id: 16, name: 'Bottle Gourd', price: 35, quantity: '1 piece', image: '/images/bottleguard.png' },
    { id: 17, name: 'Fresh Pumpkin', price: 40, quantity: '1 kg', image: 'https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=500' },
    { id: 18, name: 'Fresh Spinach', price: 20, quantity: '1 bunch', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500' },
    { id: 19, name: 'Green Peas', price: 45, quantity: '500 g', image: '/images/greenpeas.png' },
    { id: 20, name: 'Sweet Corn', price: 35, quantity: '2 pieces', image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=500' }
  ]
  //creates dispatch function to send actions to redux store
  let dispatch = useDispatch();

  return (    
    <>
    <div className="veg-page">
      {/*displays toast messages at top right for 2 seconds*/} 
      <ToastContainer position="top-right" autoClose={2000}/>
      {/*displays title for veg page*/}
        <h2 className="veg-title">Shop Fresh Vegetables</h2>
      {/*container for all vegetable cards*/}
        <div className="veg-container">
        {/*maps through each vegetable in array and creates card for it with image,name,quantity,price,add to cart button*/}
         {vegetables.map((item) => (
            <div className="veg-card" key={item.id}>
            {/*displays image*/}
              <div className="veg-image">
                <img src={item.image} alt={item.name} />
              </div>
            {/*displays name and quantity*/}
              <h3>{item.name}</h3>
              <p>{item.quantity}</p>

             {/*displays price and add to cart button*/}
              <div className="veg-bottom">
                <h3>₹{item.price}</h3>
                {/*executes when add to cart button is clicked,,dispatches addToCart action to redux store and displays toast message*/}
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
//exports veg component so it can be used in other files
export default Veg

             