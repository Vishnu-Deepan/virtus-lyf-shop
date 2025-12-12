// src/components/Navbar.jsx
import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  const links = [
    { name: "Shop", id: "shop" },
    { name: "Gallery", id: "gallery" },
    { name: "Rides", id: "rides" },
    { name: "Contests", id: "contests" },
    { name: "Community", id: "community" },
    { name: "Contact", id: "contact" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
      <div className="navbar-container">
        <div className="navbar-brand bold-title">VIRTUS LYF</div>
        
        {/* Desktop Menu */}
        <div className="navbar-links desktop-menu">
          {links.map(link => (
            <a 
              key={link.id} 
              href={`#${link.id}`}
              onClick={closeMenu}
              className="nav-link"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="https://wa.me/YOUR_PHONE_NUMBER" 
            target="_blank" 
            rel="noopener noreferrer"
            className="nav-link whatsapp-link"
          >
            WhatsApp
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          className={`hamburger ${isMenuOpen ? "active" : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMenuOpen ? "open" : ""}`}>
        {links.map(link => (
          <a 
            key={link.id} 
            href={`#${link.id}`}
            onClick={closeMenu}
            className="mobile-nav-link"
          >
            {link.name}
          </a>
        ))}
        <a 
          href="https://wa.me/YOUR_PHONE_NUMBER" 
          target="_blank" 
          rel="noopener noreferrer"
          className="mobile-nav-link whatsapp-link"
          onClick={closeMenu}
        >
          WhatsApp
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
