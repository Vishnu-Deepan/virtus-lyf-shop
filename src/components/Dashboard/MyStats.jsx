// src/components/Dashboard/MyStats.jsx
import React, { useEffect, useState } from "react";
import { getCurrentUser } from "../../utils/auth";
import { getSubmissions } from "../../utils/dataManager";

const MyStats = () => {
  const user = getCurrentUser();
  const [stats, setStats] = useState(user.stats || {
    kmDriven: 0,
    ridesAttended: 0,
    modsUploaded: 0,
    badgesEarned: [],
    contestParticipations: 0
  });

  useEffect(() => {
    // Calculate real stats from submissions
    const submissions = getSubmissions().filter(s => s.userId === user.id);
    const approvedSubmissions = submissions.filter(s => s.status === "approved");
    
    setStats({
      ...stats,
      modsUploaded: approvedSubmissions.length,
      kmDriven: stats.kmDriven || 0,
      ridesAttended: stats.ridesAttended || 0
    });
  }, [user.id]);

  const badges = [
    { id: 1, name: "First Ride", icon: "🏁", earned: stats.ridesAttended > 0 },
    { id: 2, name: "Mod Master", icon: "🔧", earned: stats.modsUploaded >= 5 },
    { id: 3, name: "Road Warrior", icon: "🛣️", earned: stats.kmDriven >= 10000 },
    { id: 4, name: "Community Star", icon: "⭐", earned: stats.modsUploaded >= 3 }
  ];

  return (
    <div className="dashboard-module">
      <div className="module-header">
        <h2>My Statistics</h2>
      </div>

      <div className="stats-grid-dashboard">
        <div className="stat-card-dashboard">
          <div className="stat-icon-large">🛣️</div>
          <div className="stat-value-dashboard">{stats.kmDriven.toLocaleString()}</div>
          <div className="stat-label-dashboard">Kilometers Driven</div>
        </div>

        <div className="stat-card-dashboard">
          <div className="stat-icon-large">🚗</div>
          <div className="stat-value-dashboard">{stats.ridesAttended}</div>
          <div className="stat-label-dashboard">Rides Attended</div>
        </div>

        <div className="stat-card-dashboard">
          <div className="stat-icon-large">🔧</div>
          <div className="stat-value-dashboard">{stats.modsUploaded}</div>
          <div className="stat-label-dashboard">Mods Uploaded</div>
        </div>

        <div className="stat-card-dashboard">
          <div className="stat-icon-large">🏆</div>
          <div className="stat-value-dashboard">{stats.contestParticipations}</div>
          <div className="stat-label-dashboard">Contest Participations</div>
        </div>
      </div>

      <div className="badges-section-dashboard">
        <h3>My Badges</h3>
        <div className="badges-grid-dashboard">
          {badges.map(badge => (
            <div 
              key={badge.id} 
              className={`badge-card-dashboard ${badge.earned ? "earned" : "locked"}`}
            >
              <div className="badge-icon-dashboard">{badge.icon}</div>
              <div className="badge-name-dashboard">{badge.name}</div>
              {badge.earned ? (
                <span className="badge-status earned">✓ Earned</span>
              ) : (
                <span className="badge-status locked">🔒 Locked</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="community-ranking">
        <h3>Community Ranking</h3>
        <div className="ranking-card">
          <div className="ranking-position"># {Math.floor(Math.random() * 100) + 1}</div>
          <div className="ranking-info">
            <p>You're ranked among the top contributors!</p>
            <p className="ranking-hint">Keep participating to improve your ranking</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyStats;

