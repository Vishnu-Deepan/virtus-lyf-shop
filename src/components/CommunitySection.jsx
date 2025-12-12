// src/components/CommunitySection.jsx
import React from "react";

// Using placeholder images - replace with your actual community images
const communityImages = Array(8).fill(null).map((_, i) => 
  `https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=400&fit=crop&sig=${i}`
);

const testimonials = [
  {
    name: "Rahul Sharma",
    location: "Mumbai",
    text: "Best quality accessories! My Virtus looks absolutely stunning now. Highly recommended!",
    rating: 5
  },
  {
    name: "Priya Patel",
    location: "Delhi",
    text: "Fast delivery and excellent customer service. The community is amazing too!",
    rating: 5
  },
  {
    name: "Amit Kumar",
    location: "Bangalore",
    text: "Premium products at great prices. My Virtus GT transformation is complete!",
    rating: 5
  }
];

const CommunitySection = () => {
  const scrollToShop = () => {
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="community" className="community-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="bold-title section-title">Join Our Thriving Community</h2>
          <p className="section-subtitle">
            Be part of India's largest Virtus owners community. Share your mods, 
            get inspiration, and connect with fellow enthusiasts.
          </p>
        </div>

        {/* Testimonials */}
        <div className="testimonials-section">
          <h3 className="testimonials-title">What Our Customers Say</h3>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="testimonial-card">
                <div className="testimonial-stars">
                  {Array(testimonial.rating).fill(0).map((_, i) => (
                    <span key={i} className="star">⭐</span>
                  ))}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Gallery */}
        <div className="community-gallery-section">
          <h3 className="gallery-title">Community Gallery</h3>
          <div className="community-gallery">
            {communityImages.map((img, idx) => (
              <div key={idx} className="gallery-item">
                <img src={img} alt={`Virtus owner ${idx + 1}`} />
                <div className="gallery-overlay">
                  <span>View Details</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="community-cta">
          <h3>Ready to Transform Your Virtus?</h3>
          <p>Join thousands of satisfied customers and start your transformation today!</p>
          <button className="btn btn-primary" onClick={scrollToShop}>
            Shop Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;
