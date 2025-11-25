import React from 'react'
import './HeroSection.css'

const HeroSection: React.FC = () => {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-left">
          <h1 className="hero-title">Comedians</h1>
        </div>
        
        <div className="hero-center">
          <div className="circular-image-wrapper">
            <div className="circular-image-border">
              <div className="circular-image">
                <img 
                  src="/akash.jpg" 
                  alt="Comedian" 
                  className="comedian-image"
                />
              </div>
            </div>
          </div>
        </div>
        
        <div className="hero-right">
          <div className="category-text">
            <p className="choose-text">Choose from</p>
            <div className="categories-line">
              <span className="number-text">100+</span>
              <h2 className="categories-title">Categories</h2>
            </div>
            <a href="#" className="explore-link">
              Explore all categories
              <span className="arrow-icon">→</span>
            </a>
          </div>
        </div>
      </div>
      
      <div className="hero-note">
        <p>This slider will work on scroll, this is</p>
      </div>
    </section>
  )
}

export default HeroSection

