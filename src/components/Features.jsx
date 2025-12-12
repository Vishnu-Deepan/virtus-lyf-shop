// src/components/Features.jsx
import React from "react";

const features = [
  {
    icon: "🚚",
    title: "Fast Delivery",
    description: "Quick and reliable shipping across India. Get your products delivered to your doorstep."
  },
  {
    icon: "✨",
    title: "Premium Quality",
    description: "Only the finest accessories and modifications. Quality guaranteed on every product."
  },
  {
    icon: "💬",
    title: "Easy Shopping",
    description: "Shop directly via WhatsApp catalog. Browse, select, and order with just a few taps."
  },
  {
    icon: "👥",
    title: "Active Community",
    description: "Join thousands of Virtus owners. Share mods, get tips, and connect with enthusiasts."
  },
  {
    icon: "🛡️",
    title: "Warranty Support",
    description: "Comprehensive warranty on all products. We stand behind everything we sell."
  },
  {
    icon: "🎯",
    title: "Expert Advice",
    description: "Get personalized recommendations from our team of Virtus modification experts."
  }
];

const Features = () => {
  return (
    <section className="features-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="bold-title section-title">Why Choose Virtus Lyf?</h2>
          <p className="section-subtitle">
            We're not just a store. We're a community dedicated to helping you 
            transform your Virtus into the car of your dreams.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, idx) => (
            <div key={idx} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

