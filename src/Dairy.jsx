
import React, { useState } from 'react'
import './Dairy.css'
import { useDispatch } from 'react-redux'
import { addToCart } from './CartSlice'
import 'react-toastify/dist/ReactToastify.css'
import { toast, ToastContainer } from 'react-toastify'

function Dairy() {

  // Stores all dairy products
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
    }
  ]

  // Product ratings, badges and discounts
  let productInfo = {
    1: { rating: 4.8, badge: 'POPULAR', discount: 10 },
    2: { rating: 4.7, badge: 'BESTSELLER', discount: 10 },
    3: { rating: 4.9, badge: 'SPECIAL PICK', discount: 15 },
    4: { rating: 4.6, badge: 'POPULAR', discount: 10 },
    5: { rating: 4.8, badge: 'BESTSELLER', discount: 12 },
    6: { rating: 4.9, badge: 'SPECIAL PICK', discount: 10 },
    7: { rating: 4.5, badge: 'POPULAR', discount: 10 },
    8: { rating: 4.7, badge: 'BESTSELLER', discount: 10 },
    9: { rating: 4.6, badge: 'SPECIAL PICK', discount: 15 }
  }

  let dispatch = useDispatch()

  // Price filter states
  const [showPriceFilter, setShowPriceFilter] = useState(false)
  const [selectedPrices, setSelectedPrices] = useState([])
  const [appliedPrices, setAppliedPrices] = useState([])

  const priceRanges = [
    { label: '₹0 - ₹100', min: 0, max: 100 },
    { label: '₹101 - ₹200', min: 101, max: 200 },
    { label: '₹201 - ₹300', min: 201, max: 300 },
    { label: '₹301 - ₹400', min: 301, max: 400 },
    { label: '₹401 - ₹500', min: 401, max: 500 },
    { label: '₹501 - ₹600', min: 501, max: 600 },
    { label: '₹601+', min: 601, max: Infinity }
  ]

  const handlePriceChange = (label) => {
    setSelectedPrices(prev =>
      prev.includes(label)
        ? prev.filter(item => item !== label)
        : [...prev, label]
    )
  }

  const filteredDairy = dairyItems.filter(item =>
    appliedPrices.length === 0 ||
    appliedPrices.some(label => {
      const range = priceRanges.find(item => item.label === label)
      return item.price >= range.min && item.price <= range.max
    })
  )

  return (
    <>
      <div className="dairy-page">

        <ToastContainer position="top-right" autoClose={2000} />

        {/* Heading and price filter */}
        <div className="dairy-header">

          <div className="dairy-heading">
            <h1>Shop Your Favourite Dairy Products</h1>
            <p>Fresh and delicious dairy essentials for every day!</p>
          </div>

          <div className="dairy-filter-section">

            <button
              className="dairy-filter-button"
              onClick={() => setShowPriceFilter(!showPriceFilter)}
            >
              Filter by Price ▼
            </button>

            {showPriceFilter && (
              <div className="dairy-filter-dropdown">

                <h4>Filter by Price</h4>

                {priceRanges.map((range, index) => (
                  <label key={index}>
                    <input
                      type="checkbox"
                      checked={selectedPrices.includes(range.label)}
                      onChange={() => handlePriceChange(range.label)}
                    />
                    {range.label}
                  </label>
                ))}

                <div className="dairy-filter-actions">

                  <button onClick={() => {
                    setAppliedPrices(selectedPrices)
                    setShowPriceFilter(false)
                  }}>
                    Apply
                  </button>

                  <button onClick={() => {
                    setSelectedPrices([])
                    setAppliedPrices([])
                  }}>
                    Clear
                  </button>

                </div>
              </div>
            )}

          </div>
        </div>

        {/* Dairy products */}
        <div className="dairy-container">

          {filteredDairy.length === 0 ? (
            <div className="dairy-no-products">
              No dairy products found in this price range.
            </div>
          ) : (

            filteredDairy.map((item) => {

              let offerPrice = Math.round(
                item.price - (item.price * productInfo[item.id].discount / 100)
              )

              return (
                <div className="dairy-card" key={item.id}>

                  {/* Product image and badge */}
                  <div className="dairy-image">

                    <img src={item.image} alt={item.name} />

                    <span className="dairy-badge">
                      {productInfo[item.id].badge === 'POPULAR' && '★ '}
                      {productInfo[item.id].badge}
                    </span>

                  </div>

                  {/* Product details */}
                  <div className="dairy-details">

                    <h3>{item.name}</h3>

                    <div className="dairy-rating">
                      <span>★</span> {productInfo[item.id].rating}
                      <small> | Customer rating</small>
                    </div>

                    <p className="dairy-quantity">{item.quantity}</p>

                    {/* Price and Add to Cart */}
                    <div className="dairy-bottom">

                      <div className="dairy-price-section">

                        <span className="dairy-original-price">
                          ₹{item.price}
                        </span>

                        <span className="dairy-price">
                          ₹{offerPrice}
                        </span>

                        <span className="dairy-discount">
                          {productInfo[item.id].discount}% OFF
                        </span>

                      </div>

                      <button onClick={() => {
                        dispatch(addToCart({ ...item, price: offerPrice }))
                        toast.success(`Item ${item.name} added to cart successfully!`)
                      }}>
                        AddToCart
                      </button>

                    </div>

                  </div>

                </div>
              )
            })
          )}

        </div>

      </div>
    </>
  )
}

export default Dairy
