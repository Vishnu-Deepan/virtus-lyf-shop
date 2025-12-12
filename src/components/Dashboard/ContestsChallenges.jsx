// src/components/Dashboard/ContestsChallenges.jsx
import React, { useEffect, useState } from "react";
import { getCurrentUser } from "../../utils/auth";
import { getContests } from "../../utils/dataManager";
import { shareToWhatsApp } from "../../utils/socialShare";

const ContestsChallenges = () => {
  const user = getCurrentUser();
  const [contests, setContests] = useState([]);

  useEffect(() => {
    const allContests = getContests();
    setContests(allContests);
  }, []);

  const handleParticipate = (contest) => {
    shareToWhatsApp(
      `I want to participate in "${contest.title}" contest! 🏆`,
      window.location.href
    );
  };

  const calculateDaysLeft = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - today;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="dashboard-module">
      <div className="module-header">
        <h2>Contests & Challenges</h2>
      </div>

      <div className="contests-list-dashboard">
        {contests.length === 0 ? (
          <div className="empty-state">
            <p>No active contests. Check back soon!</p>
          </div>
        ) : (
          contests.map((contest) => {
            const daysLeft = calculateDaysLeft(contest.deadline);
            return (
              <div key={contest.id} className="contest-card-dashboard">
                <div className="contest-card-header">
                  <div>
                    <span className="contest-category-badge">{contest.category}</span>
                    <h3>{contest.title}</h3>
                  </div>
                  {contest.status === "active" && (
                    <span className="contest-status-badge active">Active</span>
                  )}
                </div>
                <p className="contest-description-small">{contest.description}</p>
                <div className="contest-prize-info">
                  <span className="prize-icon-small">🏆</span>
                  <span>{contest.prize}</span>
                </div>
                <div className="contest-stats-small">
                  <span>👥 {contest.participants || 0} participants</span>
                  <span>⏰ {daysLeft > 0 ? `${daysLeft} days left` : "Ended"}</span>
                </div>
                <div className="contest-actions-small">
                  <button 
                    className="btn btn-primary btn-small"
                    onClick={() => handleParticipate(contest)}
                  >
                    Participate
                  </button>
                  <button className="btn btn-secondary btn-small">
                    View Details
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ContestsChallenges;

