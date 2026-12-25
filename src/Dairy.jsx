
import React from 'react'
import './Dairy.css'
import { useDispatch } from 'react-redux' 
import { addToCart } from './CartSlice'
import 'react-toastify/dist/ReactToastify.css'
import { toast, ToastContainer } from 'react-toastify'
//creates diary component
function Dairy() {
//stores all diary products in an array
  let dairyItems = [
    {
      id: 1,
      name: 'Milk',
      price: 30,
      quantity: '500 ml',
      image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500'
    },
    {
      id: 2,
      name: 'Curd',
      price: 35,
      quantity: '500 g',
      image: '/images/curd.png'
    },
    {
      id: 3,
      name: 'Paneer',
      price: 90,
      quantity: '500 g',
      image: '/images/paneer.png'
    },
    {
      id: 4,
      name: 'Butter',
      price: 55,
      quantity: '100 g',
      image: '/images/butter.png'
    },
    {
      id: 5,
      name: 'Cheese Slices',
      price: 100,
      quantity: '10 slices',
      image: '/images/cheese.png'
    },
    {
      id: 6,
      name: 'Ghee',
      price: 150,
      quantity: '200 ml',
      image: '/images/ghee.png'
    },
    {
      id: 7,
      name: 'Buttermilk',
      price: 20,
      quantity: '500 ml',
      image: '/images/buttermilk.png'
    },
    {
      id: 8,
      name: 'Lassi',
      price: 30,
      quantity: '250 ml',
      image: '/images/lassi.png'
    },
    {
      id: 9,
      name: 'Fresh Cream',
      price: 65,
      quantity: '200 ml',
      image: '/images/freshcream.png'
    },
    
      
  ]
//creates dispatch function to send actions to redux store
  let dispatch = useDispatch()
  return (
    <>
      <div className="dairy-page">
{/*displays toast message at top right for 2 seconds*/}
        <ToastContainer position="top-right" autoClose={2000} />
{/*displays page heading*/}
        <h2 className="dairy-title">
          Shop Your Favourite Dairy Products
        </h2>

        <div className="dairy-container">
    {/*maps through each item in an array*/}
          {dairyItems.map((item) => ( <div className="dairy-card" key={item.id}>
   
              <div className="dairy-image">
                <img src={item.image} alt={item.name} />
              </div>
              <h3>{item.name}</h3>
              <p>{item.quantity}</p>
{/*contains price and addtocart button*/}
              <div className="dairy-bottom">
                <h3>₹{item.price}</h3>
{/*executes when addtocart button is clicked , sends selected item details to redux store and displays success message*/}
                <button onClick={() => {dispatch(addToCart(item));toast.success(`Item ${item.name} added to cart successfully!`) }}>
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
//exports dairy components to other other files
export default Dairy
