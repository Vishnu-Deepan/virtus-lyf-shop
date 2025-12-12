// src/components/CustomizationShowcase.jsx
import React, { useState } from "react";
import { shareToWhatsApp } from "../utils/socialShare";

const customizations = [
  {
    id: 1,
    owner: "Rahul Sharma",
    location: "Mumbai",
    title: "Complete GT Transformation",
    before: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=400&fit=crop",
    after: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&h=400&fit=crop",
    mods: ["Body Kit", "18\" Alloys", "ECU Tune", "LED Lights", "Interior Upgrade"],
    description: "Transformed from stock to a head-turning GT beast with comprehensive modifications.",
    likes: 245,
    views: 1200
  },
  {
    id: 2,
    owner: "Priya Patel",
    location: "Delhi",
    title: "Luxury Interior Makeover",
    before: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop",
    after: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=400&fit=crop",
    mods: ["Premium Seat Covers", "Custom Dashboard", "Ambient Lighting", "Sound System"],
    description: "Elevated the interior to luxury standards with premium materials and attention to detail.",
    likes: 189,
    views: 980
  },
  {
    id: 3,
    owner: "Amit Kumar",
    location: "Bangalore",
    title: "Performance Beast",
    before: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&h=400&fit=crop",
    after: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=400&fit=crop",
    mods: ["Stage 2 ECU", "Exhaust System", "Cold Air Intake", "Suspension Upgrade"],
    description: "Maximized performance with professional tuning and quality upgrades.",
    likes: 312,
    views: 1500
  }
];

const CustomizationShowcase = () => {
  const [selectedCustomization, setSelectedCustomization] = useState(null);
  const [showBeforeAfter, setShowBeforeAfter] = useState("after");

  return (
    <section className="customization-showcase-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="bold-title section-title">Customization Showcase</h2>
          <p className="section-subtitle">
            Inspiring transformations from our community members
          </p>
        </div>

        <div className="customizations-grid">
          {customizations.map((customization) => (
            <div 
              key={customization.id} 
              className="customization-card"
              onClick={() => setSelectedCustomization(customization)}
            >
              <div className="customization-image-container">
                <img 
                  src={showBeforeAfter === "before" ? customization.before : customization.after} 
                  alt={customization.title}
                  className="customization-image"
                />
                <div className="customization-overlay">
                  <button 
                    className="before-after-toggle"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowBeforeAfter(showBeforeAfter === "before" ? "after" : "before");
                    }}
                  >
                    {showBeforeAfter === "before" ? "View After" : "View Before"}
                  </button>
                </div>
              </div>
              
              <div className="customization-content">
                <div className="customization-header">
                  <h3 className="customization-title">{customization.title}</h3>
                  <div className="customization-owner">
                    <span className="owner-name">{customization.owner}</span>
                    <span className="owner-location">📍 {customization.location}</span>
                  </div>
                </div>

                <p className="customization-description">{customization.description}</p>

                <div className="customization-mods">
                  <h4>Modifications:</h4>
                  <div className="mods-tags">
                    {customization.mods.map((mod, idx) => (
                      <span key={idx} className="mod-tag">{mod}</span>
                    ))}
                  </div>
                </div>

                <div className="customization-stats">
                  <span className="stat-item">❤️ {customization.likes}</span>
                  <span className="stat-item">👁️ {customization.views}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="showcase-cta">
          <h3>Showcase Your Transformation</h3>
          <p>Share your before and after photos and inspire the community!</p>
          <button 
            className="btn btn-primary"
            onClick={() => {
              shareToWhatsApp(
                "I want to submit my Virtus transformation!",
                window.location.href
              );
            }}
          >
            Submit Your Mod
          </button>
        </div>
      </div>
    </section>
  );
};

export default CustomizationShowcase;

