// src/components/CommunityGallery.jsx
import React, { useState } from "react";

const galleryImages = Array(20).fill(null).map((_, i) => ({
  id: i + 1,
  image: `https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=400&fit=crop&sig=${i}`,
  owner: `Owner ${i + 1}`,
  location: ["Mumbai", "Delhi", "Bangalore", "Pune", "Hyderabad"][i % 5],
  likes: Math.floor(Math.random() * 200) + 50,
  mods: ["Body Kit", "Alloys", "LED", "Interior"][i % 4]
}));

const CommunityGallery = () => {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedImage, setSelectedImage] = useState(null);

  const filters = [
    { id: "all", label: "All" },
    { id: "exterior", label: "Exterior" },
    { id: "interior", label: "Interior" },
    { id: "performance", label: "Performance" },
    { id: "events", label: "Events" }
  ];

  const filteredImages = selectedFilter === "all" 
    ? galleryImages 
    : galleryImages.filter(img => img.mods.toLowerCase().includes(selectedFilter));

  return (
    <section id="gallery" className="community-gallery-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="bold-title section-title">Community Gallery</h2>
          <p className="section-subtitle">
            Explore stunning Virtus transformations from our community
          </p>
        </div>

        <div className="gallery-filters">
          {filters.map(filter => (
            <button
              key={filter.id}
              className={`gallery-filter-btn ${selectedFilter === filter.id ? "active" : ""}`}
              onClick={() => setSelectedFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="gallery-grid-instagram">
          {filteredImages.map((item) => (
            <div 
              key={item.id} 
              className="gallery-item-instagram"
              onClick={() => setSelectedImage(item)}
            >
              <img src={item.image} alt={`Virtus by ${item.owner}`} />
              <div className="gallery-item-overlay">
                <div className="gallery-item-info">
                  <span className="gallery-likes">❤️ {item.likes}</span>
                  <span className="gallery-owner">{item.owner}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="gallery-cta">
          <h3>Share Your Virtus</h3>
          <p>Submit your photos and get featured in our gallery!</p>
          <button 
            className="btn btn-primary"
            onClick={() => {
              const { shareToWhatsApp } = require("../utils/socialShare");
              shareToWhatsApp("I want to submit my Virtus photos!", window.location.href);
            }}
          >
            Submit Photo
          </button>
        </div>

        {selectedImage && (
          <div className="gallery-modal" onClick={() => setSelectedImage(null)}>
            <div className="gallery-modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setSelectedImage(null)}>×</button>
              <img src={selectedImage.image} alt={selectedImage.owner} />
              <div className="modal-info">
                <h3>{selectedImage.owner}</h3>
                <p>📍 {selectedImage.location}</p>
                <p>🔧 {selectedImage.mods}</p>
                <div className="modal-actions">
                  <button className="btn btn-primary">❤️ Like ({selectedImage.likes})</button>
                  <button className="btn btn-secondary">Share</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CommunityGallery;

