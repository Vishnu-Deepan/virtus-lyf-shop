// src/components/BadgesAchievements.jsx
import React from "react";
import { badges } from "../data/communityData";

const BadgesAchievements = () => {
  // Example user badges (in real app, this would come from user profile)
  const userBadges = [1, 2, 4]; // User has earned these badges

  return (
    <section className="badges-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="bold-title section-title">Badges & Achievements</h2>
          <p className="section-subtitle">
            Earn badges by participating in rides, contests, and community activities
          </p>
        </div>

        <div className="badges-grid">
          {badges.map((badge) => {
            const isEarned = userBadges.includes(badge.id);
            return (
              <div 
                key={badge.id} 
                className={`badge-card ${isEarned ? "earned" : "locked"}`}
              >
                <div className="badge-icon-large">{badge.icon}</div>
                <h3 className="badge-name">{badge.name}</h3>
                <p className="badge-description">{badge.description}</p>
                {isEarned && <span className="badge-earned-label">✓ Earned</span>}
                {!isEarned && <span className="badge-locked-label">🔒 Locked</span>}
              </div>
            );
          })}
        </div>

        <div className="badges-info">
          <h3>How to Earn Badges</h3>
          <p>
            Participate in community rides, submit your modifications, vote in contests, 
            and contribute to discussions to unlock achievements and show off your 
            Virtus Lyf journey!
          </p>
        </div>
      </div>
    </section>
  );
};

export default BadgesAchievements;

