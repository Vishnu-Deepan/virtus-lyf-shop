// src/components/RidesEvents.jsx
import React, { useState } from "react";
import { upcomingRides, pastRides } from "../data/communityData";
import { shareToWhatsApp } from "../utils/socialShare";

const RidesEvents = () => {
  const [activeTab, setActiveTab] = useState("upcoming");

  const calculateDaysUntil = (dateString) => {
    const today = new Date();
    const eventDate = new Date(dateString);
    const diffTime = eventDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  const handleRSVP = (rideId) => {
    // In a real app, this would open a form or redirect to RSVP page
    shareToWhatsApp(
      `I'm interested in joining this ride!`,
      window.location.href
    );
  };

  return (
    <section id="rides" className="rides-events-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="bold-title section-title">Rides & Events</h2>
          <p className="section-subtitle">
            Join us for unforgettable drives, meetups, and community events
          </p>
        </div>

        <div className="rides-tabs">
          <button 
            className={`rides-tab ${activeTab === "upcoming" ? "active" : ""}`}
            onClick={() => setActiveTab("upcoming")}
          >
            Upcoming Rides
          </button>
          <button 
            className={`rides-tab ${activeTab === "past" ? "active" : ""}`}
            onClick={() => setActiveTab("past")}
          >
            Past Rides
          </button>
        </div>

        {activeTab === "upcoming" && (
          <div className="rides-grid">
            {upcomingRides.map((ride) => {
              const daysUntil = calculateDaysUntil(ride.date);
              const isFull = ride.participants >= ride.maxParticipants;
              
              return (
                <div key={ride.id} className="ride-card">
                  <div className="ride-image-container">
                    <img src={ride.image} alt={ride.title} />
                    {daysUntil > 0 && (
                      <div className="ride-countdown">
                        <span className="countdown-number">{daysUntil}</span>
                        <span className="countdown-label">Days</span>
                      </div>
                    )}
                    {isFull && <div className="ride-full-badge">Full</div>}
                  </div>
                  
                  <div className="ride-content">
                    <div className="ride-header">
                      <h3 className="ride-title">{ride.title}</h3>
                      <span className="ride-location">📍 {ride.location}</span>
                    </div>
                    
                    <div className="ride-details">
                      <div className="ride-detail-item">
                        <span className="ride-detail-icon">📅</span>
                        <span>{new Date(ride.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      </div>
                      <div className="ride-detail-item">
                        <span className="ride-detail-icon">⏰</span>
                        <span>{ride.time}</span>
                      </div>
                      <div className="ride-detail-item">
                        <span className="ride-detail-icon">🛣️</span>
                        <span>{ride.route}</span>
                      </div>
                      <div className="ride-detail-item">
                        <span className="ride-detail-icon">📏</span>
                        <span>{ride.distance}</span>
                      </div>
                    </div>

                    <p className="ride-description">{ride.description}</p>

                    <div className="ride-footer">
                      <div className="ride-participants">
                        <span className="participants-count">{ride.participants}/{ride.maxParticipants}</span>
                        <span className="participants-label">Participants</span>
                      </div>
                      <button 
                        className={`btn ${isFull ? "btn-disabled" : "btn-primary"}`}
                        onClick={() => handleRSVP(ride.id)}
                        disabled={isFull}
                      >
                        {isFull ? "Full" : "RSVP Now"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === "past" && (
          <div className="past-rides-grid">
            {pastRides.map((ride) => (
              <div key={ride.id} className="past-ride-card">
                <div className="past-ride-header">
                  <h3 className="past-ride-title">{ride.title}</h3>
                  <span className="past-ride-date">{new Date(ride.date).toLocaleDateString()}</span>
                </div>
                <div className="past-ride-stats">
                  <span>👥 {ride.participants} participants</span>
                  <span>🛣️ {ride.distance}</span>
                </div>
                <div className="past-ride-highlights">
                  <h4>Highlights:</h4>
                  <ul>
                    {ride.highlights.map((highlight, idx) => (
                      <li key={idx}>{highlight}</li>
                    ))}
                  </ul>
                </div>
                <div className="past-ride-gallery">
                  {ride.gallery.slice(0, 4).map((img, idx) => (
                    <img key={idx} src={img} alt={`Gallery ${idx + 1}`} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default RidesEvents;

