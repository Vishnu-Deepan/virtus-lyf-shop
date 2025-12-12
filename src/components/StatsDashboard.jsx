// src/components/StatsDashboard.jsx
import React from "react";
import { communityStats } from "../data/communityData";

const StatsDashboard = () => {
  const calculatePercentage = (value, max) => {
    return Math.min((value / max) * 100, 100);
  };

  return (
    <section className="stats-dashboard-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="bold-title section-title">Community Stats</h2>
          <p className="section-subtitle">
            Real-time insights into our growing Virtus community
          </p>
        </div>

        <div className="stats-grid-main">
          <div className="stat-card-large">
            <div className="stat-icon">👥</div>
            <div className="stat-value-large">{communityStats.totalMembers.toLocaleString()}</div>
            <div className="stat-label-large">Total Members</div>
            <div className="stat-change positive">+{communityStats.activeThisMonth} this month</div>
          </div>

          <div className="stat-card-large">
            <div className="stat-icon">🛣️</div>
            <div className="stat-value-large">{(communityStats.totalKms / 1000000).toFixed(1)}M</div>
            <div className="stat-label-large">Total Kilometers</div>
            <div className="stat-change positive">Driven together</div>
          </div>

          <div className="stat-card-large">
            <div className="stat-icon">🚗</div>
            <div className="stat-value-large">{communityStats.totalRides}</div>
            <div className="stat-label-large">Community Rides</div>
            <div className="stat-change positive">And counting!</div>
          </div>
        </div>

        <div className="stats-details-grid">
          <div className="stats-card">
            <h3 className="stats-card-title">Top Modifications</h3>
            <div className="mod-stats-list">
              {communityStats.topMods.map((mod, idx) => {
                const maxCount = Math.max(...communityStats.topMods.map(m => m.count));
                return (
                  <div key={idx} className="mod-stat-item">
                    <div className="mod-stat-header">
                      <span className="mod-stat-name">{mod.name}</span>
                      <span className="mod-stat-count">{mod.count}</span>
                    </div>
                    <div className="mod-stat-bar">
                      <div 
                        className="mod-stat-fill"
                        style={{ width: `${calculatePercentage(mod.count, maxCount)}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="stats-card">
            <h3 className="stats-card-title">Top Cities</h3>
            <div className="city-stats-list">
              {communityStats.topCities.map((city, idx) => (
                <div key={idx} className="city-stat-item">
                  <div className="city-stat-info">
                    <span className="city-stat-name">{city.city}</span>
                    <span className="city-stat-details">{city.members} members • {city.rides} rides</span>
                  </div>
                  <div className="city-stat-badge">#{idx + 1}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsDashboard;

