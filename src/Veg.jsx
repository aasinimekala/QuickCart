
import React, { useState } from 'react'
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

  // Product descriptions, ratings, badges and discounts
  const productInfo = {
    1: { description: 'Fresh, juicy tomatoes for everyday cooking.', rating: '4.8', badge: 'BESTSELLER', discount: 15 },
    2: { description: 'Farm-fresh potatoes for delicious meals.', rating: '4.7', badge: 'POPULAR', discount: 10 },
    3: { description: 'Fresh onions with rich natural flavour.', rating: '4.6', badge: 'SPECIAL PICK', discount: 12 },
    4: { description: 'Crunchy carrots packed with freshness.', rating: '4.8', badge: 'BESTSELLER', discount: 20 },
    5: { description: 'Fresh cabbage for healthy meals.', rating: '4.5', badge: 'POPULAR', discount: 10 },
    6: { description: 'Fresh cauliflower for tasty recipes.', rating: '4.7', badge: 'SPECIAL PICK', discount: 15 },
    7: { description: 'Fresh brinjal selected for quality.', rating: '4.6', badge: 'POPULAR', discount: 10 },
    8: { description: 'Spicy green chillies for your dishes.', rating: '4.5', badge: 'SPECIAL PICK', discount: 12 },
    9: { description: 'Cool and crunchy fresh cucumber.', rating: '4.7', badge: 'BESTSELLER', discount: 15 },
    10: { description: 'Crisp capsicum with vibrant colour.', rating: '4.8', badge: 'POPULAR', discount: 10 },
    11: { description: 'Nutritious broccoli for healthy eating.', rating: '4.9', badge: 'BESTSELLER', discount: 20 },
    12: { description: 'Fresh beetroot for nutritious meals.', rating: '4.6', badge: 'SPECIAL PICK', discount: 10 },
    13: { description: 'Fresh radish with a crisp texture.', rating: '4.5', badge: 'POPULAR', discount: 12 },
    14: { description: 'Tender ladies finger, freshly picked.', rating: '4.7', badge: 'BESTSELLER', discount: 15 },
    15: { description: 'Fresh bitter gourd for healthy cooking.', rating: '4.5', badge: 'SPECIAL PICK', discount: 10 },
    16: { description: 'Fresh bottle gourd for home cooking.', rating: '4.6', badge: 'POPULAR', discount: 15 },
    17: { description: 'Fresh pumpkin for tasty recipes.', rating: '4.7', badge: 'SPECIAL PICK', discount: 10 },
    18: { description: 'Fresh green spinach for daily nutrition.', rating: '4.8', badge: 'BESTSELLER', discount: 20 },
    19: { description: 'Sweet and fresh green peas.', rating: '4.7', badge: 'POPULAR', discount: 10 },
    20: { description: 'Sweet corn, perfect for snacks and meals.', rating: '4.8', badge: 'BESTSELLER', discount: 15 }
  };

  // Price filter states
  const [showPriceFilter, setShowPriceFilter] = useState(false);
  const [selectedPrices, setSelectedPrices] = useState([]);
  const [appliedPrices, setAppliedPrices] = useState([]);

  const priceRanges = [
    { label: '₹0 - ₹100', min: 0, max: 100 },
    { label: '₹101 - ₹200', min: 101, max: 200 },
    { label: '₹201 - ₹300', min: 201, max: 300 },
    { label: '₹301 - ₹400', min: 301, max: 400 },
    { label: '₹401 - ₹500', min: 401, max: 500 },
    { label: '₹501 - ₹600', min: 501, max: 600 },
    { label: '₹601+', min: 601, max: Infinity }
  ];

  const handlePriceChange = (label) => {
    setSelectedPrices(prev =>
      prev.includes(label)
        ? prev.filter(item => item !== label)
        : [...prev, label]
    );
  };

  const filteredVegetables = vegetables.filter(item =>
    appliedPrices.length === 0 ||
    appliedPrices.some(label => {
      const range = priceRanges.find(item => item.label === label);
      return item.price >= range.min && item.price <= range.max;
    })
  );

  //creates dispatch function to send actions to redux store
  let dispatch = useDispatch();

  return (
    <>
      <div className="veg-page">

        {/*displays toast messages*/}
        <ToastContainer position="top-right" autoClose={2000} />

        {/* Page title and price filter */}
        <div className="veg-header">

          <div className="veg-heading">
            <h2 className="veg-title">Shop Fresh Vegetables </h2>
            <p className="veg-subtitle">
              Fresh picks, delivered with care.
            </p>
          </div>

          {/* Price filter */}
          <div className="veg-filter-area">
            <button
              className="veg-filter-button"
              onClick={() => setShowPriceFilter(!showPriceFilter)}
            >
               Filter by Price
            </button>

            {showPriceFilter && (
              <div className="veg-filter-dropdown">
                <h5>Filter by Price</h5>

                {priceRanges.map((range, index) => (
                  <label key={index} className="veg-filter-option">
                    <input
                      type="checkbox"
                      checked={selectedPrices.includes(range.label)}
                      onChange={() => handlePriceChange(range.label)}
                    />
                    {range.label}
                  </label>
                ))}

                <div className="veg-filter-actions">
                   <button onClick={() => {
                    setAppliedPrices(selectedPrices);
                    setShowPriceFilter(false);
                  }}>
                    Apply
                  </button>
                  <button onClick={() => {
                    setSelectedPrices([]);
                    setAppliedPrices([]);
                  }}>
                    Clear
                  </button>

                 
                </div>
              </div>
            )}
          </div>

        </div>

        {/*container for all vegetable cards*/}
        <div className="veg-container">

          {filteredVegetables.map((item) => {
            const discount = productInfo[item.id].discount;
            const offerPrice = Math.round(item.price - (item.price * discount / 100));

            return (
              <div className="veg-card" key={item.id}>

                {/* Product image and moving badge */}
                <div className="veg-image">
                  <img src={item.image} alt={item.name} />
                  <span className="veg-offer-badge">
                    ★ {productInfo[item.id].badge}
                  </span>
                </div>

                {/* Product details */}
                <h3>{item.name}</h3>
                <p className="veg-quantity">{item.quantity}</p>

                <p className="veg-description">
                  {productInfo[item.id].description}
                </p>

                <div className="veg-rating">
                  <span>★</span> {productInfo[item.id].rating}
                  <small> | Customer rating</small>
                </div>

                {/* Original and offer price */}
                <div className="veg-price-section">
                  <span className="veg-original-price">₹{item.price}</span>
                  <span className="veg-offer-price">₹{offerPrice}</span>
                  <span className="veg-discount">{discount}% OFF</span>
                </div>

                {/* Original AddToCart functionality */}
                <div className="veg-bottom">
                  <button onClick={() => {
                    dispatch(addToCart({ ...item, price: offerPrice }));
                    toast.success(`Item ${item.name} added to cart successfully!`);
                  }}>
                    AddToCart
                  </button>
                </div>

              </div>
            );
          })}

        </div>

        {filteredVegetables.length === 0 && (
          <div className="veg-no-products">
            No vegetables found in this price range.
          </div>
        )}

      </div>
    </>
  )
}

//exports veg component so it can be used in other files
export default Veg
