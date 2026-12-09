
import React from 'react'
import './Desserts.css'
import { useDispatch } from 'react-redux';
import { addToCart } from './CartSlice';
import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from 'react-toastify';

function Desserts() {

  let desserts = [
    {
      id: 1,
      name: 'Chocolate Cake',
      price: 120,
      quantity: '1 slice',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500'
    },
    {
      id: 2,
      name: 'Strawberry Cheesecake',
      price: 150,
      quantity: '1 slice',
      image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500'
    },
    {
      id: 3,
      name: 'Chocolate Brownie',
      price: 90,
      quantity: '2 pieces',
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500'
    },
    {
      id: 4,
      name: 'Vanilla Ice Cream',
      price: 80,
      quantity: '2 scoops',
      image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500'
    },
    {
      id: 5,
      name: 'Chocolate Donut',
      price: 60,
      quantity: '1 piece',
      image: 'https://images.unsplash.com/photo-1551024506-0bc2b7ecb4a6?w=500'
    },
    {
      id: 6,
      name: 'Red Velvet Cake',
      price: 140,
      quantity: '1 slice',
      image: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=500'
    },
    {
      id: 7,
      name: 'Blueberry Muffin',
      price: 75,
      quantity: '1 piece',
      image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=500'
    },
    {
      id: 8,
      name: 'Chocolate Cupcake',
      price: 70,
      quantity: '1 piece',
      image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500'
    },
    {
      id: 9,
      name: 'Waffles',
      price: 130,
      quantity: '1 plate',
      image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=500'
    },
    {
      id: 10,
      name: 'Gulab Jamun',
      price: 50,
      quantity: '2 pieces',
      image: 'https://images.unsplash.com/photo-1666190092159-3b3c9f8c2f6d?w=500'
    }
  ]
   let dispatch = useDispatch();
  return (
    <>
      <div className="dessert-page">
        <ToastContainer position="top-center" autoClose={2000}/>

        

        <h2 className="dessert-title">
          Shop Your Favourite Desserts
        </h2>

        <div className="dessert-container">

          {desserts.map((item) => (
            <div className="dessert-card" key={item.id}>

              <div className="dessert-image">
                <img src={item.image} alt={item.name} />
              </div>

              <h3>{item.name}</h3>

              <p>{item.quantity}</p>

              <div className="dessert-bottom">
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

export default Desserts



