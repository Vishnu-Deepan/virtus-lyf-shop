// src/components/Dashboard/EventsRides.jsx
import React, { useEffect, useState } from "react";
import { getCurrentUser } from "../../utils/auth";
import { getRides } from "../../utils/dataManager";
import { shareToWhatsApp } from "../../utils/socialShare";

const EventsRides = () => {
  const user = getCurrentUser();
  const [rides, setRides] = useState([]);
  const [activeTab, setActiveTab] = useState("upcoming");

  useEffect(() => {
    const allRides = getRides();
    const today = new Date();
    
    const upcoming = allRides.filter(r => new Date(r.date) >= today);
    const past = allRides.filter(r => new Date(r.date) < today);
    
    setRides({ upcoming, past });
  }, []);

  const handleRSVP = (ride) => {
    shareToWhatsApp(
      `I want to RSVP for "${ride.title}" on ${new Date(ride.date).toLocaleDateString()}`,
      window.location.href
    );
  };

  const calculateDaysUntil = (dateString) => {
    const today = new Date();
    const eventDate = new Date(dateString);
    const diffTime = eventDate - today;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="dashboard-module">
      <div className="module-header">
        <h2>Events & Rides</h2>
        <div className="rides-tabs-small">
          <button 
            className={`tab-btn ${activeTab === "upcoming" ? "active" : ""}`}
            onClick={() => setActiveTab("upcoming")}
          >
            Upcoming
          </button>
          <button 
            className={`tab-btn ${activeTab === "past" ? "active" : ""}`}
            onClick={() => setActiveTab("past")}
          >
            Past
          </button>
        </div>
      </div>

      {activeTab === "upcoming" && (
        <div className="rides-list-dashboard">
          {rides.upcoming?.length === 0 ? (
            <div className="empty-state">
              <p>No upcoming rides scheduled. Check back soon!</p>
            </div>
          ) : (
            rides.upcoming?.map((ride) => {
              const daysUntil = calculateDaysUntil(ride.date);
              return (
                <div key={ride.id} className="ride-card-dashboard">
                  <div className="ride-card-header">
                    <h3>{ride.title}</h3>
                    {daysUntil > 0 && (
                      <span className="days-badge">{daysUntil} days</span>
                    )}
                  </div>
                  <div className="ride-card-details">
                    <p>📅 {new Date(ride.date).toLocaleDateString()}</p>
                    <p>⏰ {ride.time}</p>
                    <p>📍 {ride.location}</p>
                    <p>🛣️ {ride.route}</p>
                    <p>📏 {ride.distance}</p>
                  </div>
                  <p className="ride-description-small">{ride.description}</p>
                  <div className="ride-card-footer">
                    <span className="participants-info">
                      👥 {ride.participants || 0}/{ride.maxParticipants || 50}
                    </span>
                    <button 
                      className="btn btn-primary btn-small"
                      onClick={() => handleRSVP(ride)}
                    >
                      RSVP
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {activeTab === "past" && (
        <div className="rides-list-dashboard">
          {rides.past?.length === 0 ? (
            <div className="empty-state">
              <p>No past rides to display.</p>
            </div>
          ) : (
            rides.past?.map((ride) => (
              <div key={ride.id} className="ride-card-dashboard past">
                <div className="ride-card-header">
                  <h3>{ride.title}</h3>
                  <span className="past-badge">Past</span>
                </div>
                <div className="ride-card-details">
                  <p>📅 {new Date(ride.date).toLocaleDateString()}</p>
                  <p>📍 {ride.location}</p>
                  <p>🛣️ {ride.distance}</p>
                </div>
                {ride.highlights && (
                  <div className="ride-highlights">
                    <strong>Highlights:</strong>
                    <ul>
                      {ride.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default EventsRides;

