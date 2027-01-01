
import React, { useState } from 'react'
import './Nonveg.css'
import { useDispatch } from 'react-redux'
import { addToCart } from './CartSlice'
import 'react-toastify/dist/ReactToastify.css'
import { toast, ToastContainer } from 'react-toastify'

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

  // Product descriptions, ratings, badges and discounts
  const productInfo = {
    1: { description: 'Fresh and tender chicken curry pieces.', rating: '4.5', badge: 'BESTSELLER', discount: 10 },
    2: { description: 'Protein-rich and fresh chicken breast.', rating: '4.6', badge: 'SPECIAL PICK', discount: 15 },
    3: { description: 'Juicy chicken drumsticks for delicious meals.', rating: '4.4', badge: 'POPULAR', discount: 12 },
    4: { description: 'Fresh chicken wings, perfect for snacks.', rating: '4.3', badge: 'SPECIAL PICK', discount: 10 },
    5: { description: 'Soft and fresh boneless chicken pieces.', rating: '4.7', badge: 'BESTSELLER', discount: 15 },
    6: { description: 'Fresh mutton curry cut for tasty curries.', rating: '4.5', badge: 'SPECIAL PICK', discount: 10 },
    7: { description: 'Tender and fresh boneless mutton.', rating: '4.6', badge: 'BESTSELLER', discount: 12 },
    8: { description: 'Freshly prepared mutton keema.', rating: '4.4', badge: 'POPULAR', discount: 10 },
    9: { description: 'Fresh goat liver, carefully selected.', rating: '4.2', badge: 'SPECIAL PICK', discount: 10 },
    10: { description: 'Fresh prawns, perfect for seafood dishes.', rating: '4.6', badge: 'BESTSELLER', discount: 15 },
    11: { description: 'Fresh Rohu fish for everyday cooking.', rating: '4.3', badge: 'POPULAR', discount: 10 },
    12: { description: 'Fresh Katla fish with delicious taste.', rating: '4.4', badge: 'SPECIAL PICK', discount: 12 },
    13: { description: 'Premium salmon fillet for a healthy meal.', rating: '4.8', badge: 'BESTSELLER', discount: 15 },
    14: { description: 'Fresh Seer fish with rich flavour.', rating: '4.5', badge: 'POPULAR', discount: 10 },
    15: { description: 'Fresh Pomfret fish for seafood lovers.', rating: '4.4', badge: 'SPECIAL PICK', discount: 12 },
    16: { description: 'Fresh crab, perfect for seafood curry.', rating: '4.3', badge: 'POPULAR', discount: 10 },
    17: { description: 'Fresh squid for delicious seafood recipes.', rating: '4.2', badge: 'SPECIAL PICK', discount: 10 },
    18: { description: 'Tasty chicken sausages for quick meals.', rating: '4.3', badge: 'BESTSELLER', discount: 15 },
    19: { description: 'Delicious chicken seekh kebabs.', rating: '4.5', badge: 'POPULAR', discount: 10 },
    20: { description: 'Farm fresh eggs for everyday nutrition.', rating: '4.7', badge: 'BESTSELLER', discount: 10 }
  }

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

  // Handles checkbox selection
  const handlePriceChange = (label) => {
    setSelectedPrices(prev =>
      prev.includes(label)
        ? prev.filter(item => item !== label)
        : [...prev, label]
    );
  };

  // Filters nonveg products according to selected price
  const filteredNonveg = nonveg.filter(item =>
    appliedPrices.length === 0 ||
    appliedPrices.some(label => {
      const range = priceRanges.find(item => item.label === label);
      return item.price >= range.min && item.price <= range.max;
    })
  );

  // Creates dispatch function
  let dispatch = useDispatch();

  return (
    <div className="nonveg-page">

      <ToastContainer position="top-right" autoClose={2000} />

      {/* Page title and price filter */}
      <div className="nonveg-header">

        <div className="nonveg-heading">
          <h1>Fresh Non-Veg Delights </h1>
          <p className="nonveg-subtitle">
            Fresh cuts, quality seafood and delicious picks for your kitchen!
          </p>
        </div>

        {/* Price filter */}
        <div className="nonveg-filter-section">
          <button
            className="price-filter-btn"
            onClick={() => setShowPriceFilter(!showPriceFilter)}
          >
            <i className="bi bi-funnel"></i> Filter by Price
          </button>

          {showPriceFilter && (
            <div className="price-filter-box">
              <h3>Select Price Range</h3>

              {priceRanges.map((range, index) => (
                <label key={index} className="price-option">
                  <input
                    type="checkbox"
                    checked={selectedPrices.includes(range.label)}
                    onChange={() => handlePriceChange(range.label)}
                  />
                  {range.label}
                </label>
              ))}

              <div className="filter-buttons">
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

      {/* Product grid */}
      <div className="nonveg-container">

        {filteredNonveg.length > 0 ? (
          filteredNonveg.map(item => {
            const discount = productInfo[item.id].discount
            const offerPrice = Math.round(item.price - (item.price * discount / 100))

            return (
              <div className="nonveg-card" key={item.id}>

                {/* Product image and moving badge */}
                <div className="nonveg-image-container">
                  <span className="nonveg-offer">
                    ★ {productInfo[item.id].badge}
                  </span>

                  <img
                    src={item.image}
                    alt={item.name}
                    className="nonveg-image"
                  />
                </div>

                {/* Product details */}
                <div className="nonveg-bottom">
                  <h3>{item.name}</h3>

                  <p className="nonveg-description">
                    {productInfo[item.id].description}
                  </p>

                  <div className="nonveg-rating">
                    <span>★</span> {productInfo[item.id].rating}
                    <small> | Customer rating</small>
                  </div>

                  <p className="nonveg-quantity">{item.quantity}</p>

                  {/* Original and offer price */}
                  <div className="nonveg-price-section">
                    <span className="nonveg-original-price">
                      ₹{item.price}
                    </span>

                    <span className="nonveg-price">
                      ₹{offerPrice}
                    </span>

                    <span className="nonveg-discount">
                      {discount}% OFF
                    </span>
                  </div>

                  {/* Add to cart */}
                  <button
                    className="nonveg-add-btn"
                    onClick={() => {
                      dispatch(addToCart({ ...item, price: offerPrice }))
                      toast.success(`${item.name} added to cart!`)
                    }}
                  >
                    ADD TO CART
                  </button>
                </div>

              </div>
            )
          })
        ) : (
          <h3 className="no-products">
            No products found in this price range.
          </h3>
        )}

      </div>

    </div>
  )
}

export default Nonveg
