
import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  FaLeaf,
  FaTruck,
  FaAward,
  FaShieldAlt,
  FaShoppingCart,
  FaArrowRight,
  FaStar,
  FaGift,
  FaCopy
} from 'react-icons/fa'
import './Home.css'

function Home() {

  const offerEnd = new Date('2027-01-03T23:59:59+05:30').getTime()

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  const [offerExpired, setOfferExpired] = useState(false)
  const [copiedTop, setCopiedTop] = useState(false)
  const [copiedCard, setCopiedCard] = useState('')

  useEffect(() => {

    const updateCountdown = () => {

      const difference = offerEnd - new Date().getTime()

      if (difference <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0
        })
        setOfferExpired(true)
        return
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      })

      setOfferExpired(false)
    }

    updateCountdown()

    const interval = setInterval(updateCountdown, 1000)

    return () => clearInterval(interval)

  }, [])

  const copyCoupon = (code, location) => {

    navigator.clipboard.writeText(code)
      .then(() => {
        if (location === 'top') {
          setCopiedTop(true)
          setTimeout(() => setCopiedTop(false), 2000)
        } else {
          setCopiedCard(code)
          setTimeout(() => setCopiedCard(''), 2000)
        }
      })
      .catch(() => {
        alert('Unable to copy. Please copy the code manually.')
      })
  }

  const coupons = [
    {
      code: 'SAVE10',
      discount: '10%',
      label: 'WELCOME OFFER',
      description: 'Enjoy savings on your grocery order.'
    },
    {
      code: 'SAVE20',
      discount: '20%',
      label: 'SPECIAL DEAL',
      description: 'Get more savings on your favourites.'
    },
    {
      code: 'WELCOME5',
      discount: '5%',
      label: 'FIRST ORDER',
      description: 'A little welcome gift from QuickCart.'
    },
    {
      code: 'NY2027',
      discount: '25%',
      label: 'NEW YEAR SPECIAL',
      description: 'Celebrate the New Year with extra savings.'
    }
  ]

  return (
    <div className="home-page container-fluid">

      {/* NEW YEAR OFFER BANNER */}

      <div className="new-year-offer">

        <div className="offer-left">

          <div className="offer-icon">
            <FaGift />
          </div>

          <div className="offer-text">
            <h5>NEW YEAR SPECIAL</h5>
            <p>Celebrate with up to 25% OFF!</p>
          </div>

        </div>

        {/* CENTRE COUNTDOWN */}

        <div className="offer-countdown">

          <p className="offer-countdown-title">
            OFFER ENDS IN
          </p>

          <div className="offer-timer">

            <div className="timer-box">
              <h4>{String(timeLeft.days).padStart(2, '0')}</h4>
              <small>Days</small>
            </div>

            <span className="timer-colon">:</span>

            <div className="timer-box">
              <h4>{String(timeLeft.hours).padStart(2, '0')}</h4>
              <small>Hours</small>
            </div>

            <span className="timer-colon">:</span>

            <div className="timer-box">
              <h4>{String(timeLeft.minutes).padStart(2, '0')}</h4>
              <small>Mins</small>
            </div>

            <span className="timer-colon">:</span>

            <div className="timer-box">
              <h4>{String(timeLeft.seconds).padStart(2, '0')}</h4>
              <small>Secs</small>
            </div>

          </div>

        </div>

        {/* COPY BUTTON */}

        <div className="offer-action">

          <button
            className="offer-copy-btn"
            onClick={() => copyCoupon('NY2027', 'top')}
            disabled={offerExpired}
          >
            <FaCopy /> {offerExpired ? 'Offer Ended' : copiedTop ? 'COPIED!' : 'NY2027'}
          </button>

        </div>

      </div>

      {/* BRAND NAME */}

      <div className="brand-name">
        QuickCart
        <span>FRESH PICKS. HAPPY MOMENTS.</span>
      </div>

      {/* HERO SECTION */}

      <div className="hero-section">

        <div className="row align-items-center g-4">

          {/* HERO CONTENT */}

          <div className="col-lg-6 col-md-12 hero-content">

            <span className="hero-tag">
              <FaLeaf /> FRESHNESS, DELIVERED
            </span>

            <h1 className="hero-title">
              Welcome to
              <span className="gradient-text"> QuickCart.</span>
            </h1>

            <p className="hero-description">
              Your one-stop shop for fresh groceries,
              delicious food and everyday essentials,
              right at your fingertips!
            </p>

            {/* FEATURE CARDS */}

            <div className="feature-list">

              <div className="feature-card">
                <div className="feature-icon delivery-icon">
                  <FaTruck />
                </div>
                <div>
                  <h6>Fast Delivery</h6>
                  <small>At your doorstep</small>
                </div>
              </div>

              <div className="feature-card">
                <div className="feature-icon quality-icon">
                  <FaAward />
                </div>
                <div>
                  <h6>Best Quality</h6>
                  <small>Always fresh</small>
                </div>
              </div>

              <div className="feature-card">
                <div className="feature-icon secure-icon">
                  <FaShieldAlt />
                </div>
                <div>
                  <h6>Secure Payment</h6>
                  <small>Shop with confidence</small>
                </div>
              </div>

            </div>

            {/* ORDER BUTTON */}

            <div className="hero-buttons">

              <Link to="/veg" className="order-now-button">
                <FaShoppingCart />
                Order Now
                <FaArrowRight className="arrow-icon" />
              </Link>

            </div>

            {/* CUSTOMER RATING */}

            <div className="customer-note">

              <div className="customer-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar key={star} />
                ))}
              </div>

              <span>Your happy shopping destination</span>

            </div>

          </div>

          {/* HERO IMAGE */}

          <div className="col-lg-6 col-md-12 hero-visual">

            <div className="hero-image-wrapper">

              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&auto=format&fit=crop"
                alt="Fresh vegetables and groceries"
                className="hero-image"
              />

              <div className="image-glass-card">
                <span>FRESH PICKS</span>
                <h3>Freshness in every basket.</h3>
                <p>Good food. Great mood. Every day.</p>
              </div>

            </div>

            {/* FLOATING BADGES */}

            <div className="floating-badge floating-badge-top">
              <FaLeaf />
              <span>100% Fresh</span>
            </div>

            <div className="floating-badge floating-badge-bottom">
              <FaTruck />
              <span>Quick Delivery</span>
            </div>

            {/* DECORATIVE ELEMENTS */}

            <div className="decor decor-one"></div>
            <div className="decor decor-two"></div>
            <div className="decor decor-three"></div>

          </div>

        </div>

      </div>

      {/* COUPON SECTION */}

      <section className="coupon-section">

        <div className="coupon-header">

          <span className="coupon-small-heading">
            <FaGift /> EXCLUSIVE SAVINGS
          </span>

          <h2 className="coupon-heading">
            Special Offers for You
          </h2>

          <p className="coupon-subheading">
            Unlock exciting savings on your favourite groceries.
          </p>

        </div>

        <div className="row g-4">

          {coupons.map((coupon) => (

            <div className="col-lg-3 col-md-6 col-12" key={coupon.code}>

              <div className="coupon-card">

                <span className="coupon-label">
                  {coupon.label}
                </span>

                <h2 className="coupon-discount">
                  {coupon.discount}
                  <span> OFF</span>
                </h2>

                <p className="coupon-description">
                  {coupon.description}
                </p>

                <div className="coupon-code-row">

                  <span className="coupon-code">
                    {coupon.code}
                  </span>

                  <button
                    className="coupon-copy-btn"
                    onClick={() => copyCoupon(coupon.code, 'card')}
                  >
                    <FaCopy />
                    {copiedCard === coupon.code ? 'Copied' : 'Copy'}
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

    </div>
  )
}

export default Home

