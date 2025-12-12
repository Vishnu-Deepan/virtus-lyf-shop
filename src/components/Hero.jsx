// src/components/Hero.jsx
import React, { useEffect, useState } from "react";
import heroImage from "../assets/virtus-hero.jpg";

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToShop = () => {
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToCommunity = () => {
    document.getElementById("community")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToRides = () => {
    document.getElementById("rides")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToGallery = () => {
    document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section 
      className="hero-section"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.7)), url(${heroImage})`,
        transform: `translateY(${scrollY * 0.5}px)`,
        backgroundPosition: `center ${scrollY * 0.3}px`
      }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="hero-badge">Premium Virtus Accessories</div>
        <h1 className="bold-title hero-title">
          VIRTUS LYF
          <span className="hero-subtitle">Drive the Lifestyle</span>
        </h1>
        <p className="hero-description">
          Join thousands of Virtus owners who trust us for premium accessories, 
          exclusive mods, and a thriving community. Transform your ride today.
        </p>
        <div className="hero-buttons">
          <button 
            className="btn btn-primary"
            onClick={scrollToShop}
          >
            <span>Shop Now</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button 
            className="btn btn-secondary"
            onClick={scrollToCommunity}
          >
            Join Community
          </button>
          <button 
            className="btn btn-secondary"
            onClick={scrollToRides}
          >
            Upcoming Rides
          </button>
          <button 
            className="btn btn-secondary"
            onClick={scrollToGallery}
          >
            View Gallery
          </button>
        </div>
        <div className="hero-stats">
          <div className="stat-item">
            <div className="stat-number">10K+</div>
            <div className="stat-label">Happy Customers</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">500+</div>
            <div className="stat-label">Products</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">5K+</div>
            <div className="stat-label">Community Members</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
