
import React, { useState } from 'react'
import './Desserts.css'
import { useDispatch } from 'react-redux';
import { addToCart } from './CartSlice';
import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from 'react-toastify';

//creates desserts component
function Desserts() {

  //stores all desserts details in an array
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
      image: '/images/donut.png'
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
      name: 'Cupcakes',
      price: 150,
      quantity: '4 piece',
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
      price: 90,
      quantity: '5 pieces',
      image: '/images/gulabjamun.png'
    }
  ]

  //stores dessert ratings, badges and discounts
  let productInfo = {
    1: { rating: 4.8, badge: 'BESTSELLER', discount: 10 },
    2: { rating: 4.9, badge: 'SPECIAL PICK', discount: 15 },
    3: { rating: 4.7, badge: 'POPULAR', discount: 12 },
    4: { rating: 4.6, badge: 'POPULAR', discount: 10 },
    5: { rating: 4.5, badge: 'SPECIAL PICK', discount: 10 },
    6: { rating: 4.8, badge: 'BESTSELLER', discount: 15 },
    7: { rating: 4.6, badge: 'POPULAR', discount: 10 },
    8: { rating: 4.9, badge: 'BESTSELLER', discount: 12 },
    9: { rating: 4.7, badge: 'SPECIAL PICK', discount: 10 },
    10: { rating: 4.8, badge: 'POPULAR', discount: 10 }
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

  // Filters desserts according to selected price
  const filteredDesserts = desserts.filter(item =>
    appliedPrices.length === 0 ||
    appliedPrices.some(label => {
      const range = priceRanges.find(item => item.label === label);
      return item.price >= range.min && item.price <= range.max;
    })
  );

  //creates dispatch function
  let dispatch = useDispatch();

  return (
    <>
      <div className="dessert-page">

        {/*displays toast messages*/}
        <ToastContainer position="top-right" autoClose={2000}/>

        {/*heading and price filter*/}
        <div className="dessert-header">

          <div className="dessert-heading">
            <h1>Shop Your Favourite Desserts</h1>
            <p>Enjoy your favourite sweet treats!</p>
          </div>

          <div className="dessert-filter-section">

            <button
              className="dessert-filter-button"
              onClick={() => setShowPriceFilter(!showPriceFilter)}
            >
              Filter by Price
            </button>

            {showPriceFilter && (
              <div className="dessert-filter-dropdown">

                <h4>Filter by Price</h4>

                {priceRanges.map((range, index) => (
                  <label key={index} className="dessert-filter-option">
                    <input
                      type="checkbox"
                      checked={selectedPrices.includes(range.label)}
                      onChange={() => handlePriceChange(range.label)}
                    />
                    {range.label}
                  </label>
                ))}

                <div className="dessert-filter-actions">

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

        {/*displays dessert products*/}
        <div className="dessert-container">

          {filteredDesserts.length > 0 ? (
            filteredDesserts.map((item) => {

              let discount = productInfo[item.id].discount;
              let offerPrice = Math.round(item.price - (item.price * discount / 100));

              return (
                <div className="dessert-card" key={item.id}>

                  {/*dessert image and badge*/}
                  <div className="dessert-image">
                    <img src={item.image} alt={item.name} />

                    <span className="dessert-badge">
                      {productInfo[item.id].badge === 'POPULAR' && '★ '}
                      {productInfo[item.id].badge}
                    </span>
                  </div>

                  {/*dessert details*/}
                  <div className="dessert-details">

                    <h3>{item.name}</h3>

                    {/*customer rating*/}
                    <div className="dessert-rating">
                      <span>★</span> {productInfo[item.id].rating}
                      <small> | Customer rating</small>
                    </div>

                    <p className="dessert-quantity">
                      {item.quantity}
                    </p>

                    {/*price and add to cart*/}
                    <div className="dessert-bottom">

                      <div className="dessert-price-section">
                        <span className="dessert-original-price">
                          ₹{item.price}
                        </span>

                        <span className="dessert-price">
                          ₹{offerPrice}
                        </span>

                        <span className="dessert-discount">
                          {discount}% OFF
                        </span>
                      </div>

                      <button onClick={() => {
                        dispatch(addToCart({ ...item, price: offerPrice }));
                        toast.success(`Item ${item.name} added to cart successfully!`);
                      }}>
                        AddToCart
                      </button>

                    </div>
                  </div>

                </div>
              );
            })
          ) : (
            <h3 className="dessert-no-products">
              No desserts found in this price range.
            </h3>
          )}

        </div>
      </div>
    </>
  )
}

//exports desserts component
export default Desserts
