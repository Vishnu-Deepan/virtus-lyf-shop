// src/components/Testimonials.jsx
import React from "react";

const testimonials = [
  {
    name: "Rahul Sharma",
    location: "Mumbai",
    text: "Best quality accessories! My Virtus looks absolutely stunning now. The customer service is top-notch and delivery was super fast. Highly recommended!",
    rating: 5,
    product: "Exterior Mods"
  },
  {
    name: "Priya Patel",
    location: "Delhi",
    text: "Fast delivery and excellent customer service. The community is amazing too! I've transformed my Virtus GT completely with their products.",
    rating: 5,
    product: "GT Accessories"
  },
  {
    name: "Amit Kumar",
    location: "Bangalore",
    text: "Premium products at great prices. My Virtus GT transformation is complete! The detailing products are exceptional quality.",
    rating: 5,
    product: "Detailing & Care"
  },
  {
    name: "Sneha Reddy",
    location: "Hyderabad",
    text: "Love the interior upgrades! The seat covers and floor mats are premium quality. My car looks like a luxury vehicle now!",
    rating: 5,
    product: "Interior Upgrades"
  },
  {
    name: "Vikram Singh",
    location: "Pune",
    text: "Amazing experience from start to finish. The WhatsApp catalog made shopping so easy. Great products and even better service!",
    rating: 5,
    product: "Merch"
  },
  {
    name: "Anjali Mehta",
    location: "Chennai",
    text: "The best Virtus accessories store in India! Quality is unmatched and the community support is incredible. 5 stars!",
    rating: 5,
    product: "Exterior Mods"
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="testimonials-section-standalone">
      <div className="section-container">
        <div className="section-header">
          <h2 className="bold-title section-title">What Our Customers Say</h2>
          <p className="section-subtitle">
            Don't just take our word for it. See what thousands of satisfied customers 
            have to say about their Virtus transformation journey.
          </p>
        </div>

        <div className="testimonials-grid-standalone">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="testimonial-card-standalone">
              <div className="testimonial-stars">
                {Array(testimonial.rating).fill(0).map((_, i) => (
                  <span key={i} className="star">⭐</span>
                ))}
              </div>
              <p className="testimonial-text">"{testimonial.text}"</p>
              <div className="testimonial-author">
                <div>
                  <strong>{testimonial.name}</strong>
                  <span className="testimonial-location">{testimonial.location}</span>
                </div>
                <span className="testimonial-product">{testimonial.product}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

