// src/components/Dashboard/ShopMerchandise.jsx
import React from "react";
import { productCategories, openWhatsAppCatalog } from "../../data/products";

const ShopMerchandise = () => {
  return (
    <div className="dashboard-module">
      <div className="module-header">
        <h2>Shop & Merchandise</h2>
      </div>

      <div className="shop-grid-dashboard">
        {productCategories.map((category) => (
          <div 
            key={category.id} 
            className="shop-card-dashboard"
            onClick={() => openWhatsAppCatalog(category.whatsappLink)}
          >
            <div 
              className="shop-card-image"
              style={{ backgroundImage: `url(${category.img})` }}
            >
              <div className="shop-card-overlay"></div>
            </div>
            <div className="shop-card-content">
              <h3>{category.title}</h3>
              <p>{category.description}</p>
              <div className="shop-products-preview">
                {category.products.slice(0, 3).map((product, idx) => (
                  <span key={idx} className="product-tag-small">{product}</span>
                ))}
                {category.products.length > 3 && (
                  <span className="product-tag-small">+{category.products.length - 3} more</span>
                )}
              </div>
              <button className="btn btn-primary btn-small btn-full">
                Shop on WhatsApp
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="shop-cta-dashboard">
        <p>💬 Need help choosing? Chat with us on WhatsApp!</p>
        <a 
          href="https://wa.me/YOUR_PHONE_NUMBER" 
          target="_blank" 
          rel="noopener noreferrer"
          className="whatsapp-link-dashboard"
        >
          Open WhatsApp
        </a>
      </div>
    </div>
  );
};

export default ShopMerchandise;

