
import React from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <div className="home-page">

      <div className="brand-name">
        🛒 QuickCart
        <span>FRESH PICKS. HAPPY MOMENTS.</span>
      </div>

      <div className="hero-section">

        <div className="hero-content">

          <span className="hero-tag">
            GOOD FOOD, GOOD MOOD
          </span>

          <h1>
            Everyday cravings,
            <span> made a little more special.</span>
          </h1>

          <p>
            From fresh vegetables to delicious meals and
            irresistible desserts, find everything you love
            in one happy place.
          </p>

          <div className="hero-buttons">

            <Link to="/veg" className="explore-button">
              Explore Fresh Picks →
            </Link>

          </div>

        </div>

        <div className="hero-image">

          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1000"
            alt="Fresh and delicious food"
          />

          <div className="image-caption">
            <span>MADE WITH LOVE</span>
            <h3>A little joy in every bite.</h3>
          </div>

        </div>

      </div>

    </div>
  )
}

export default Home

