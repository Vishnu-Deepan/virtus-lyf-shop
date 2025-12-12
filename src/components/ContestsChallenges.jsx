// src/components/ContestsChallenges.jsx
import React, { useState } from "react";
import { contests } from "../data/communityData";
import { shareToWhatsApp } from "../utils/socialShare";

const ContestsChallenges = () => {
  const [selectedContest, setSelectedContest] = useState(null);

  const handleParticipate = (contest) => {
    shareToWhatsApp(
      `I want to participate in "${contest.title}" contest! 🏆`,
      window.location.href
    );
  };

  const handleVote = (contestId) => {
    // In a real app, this would submit a vote
    alert("Vote submitted! Thank you for participating.");
  };

  return (
    <section id="contests" className="contests-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="bold-title section-title">Contests & Challenges</h2>
          <p className="section-subtitle">
            Compete, showcase your mods, and win amazing prizes!
          </p>
        </div>

        <div className="contests-grid">
          {contests.map((contest) => {
            const deadline = new Date(contest.deadline);
            const daysLeft = Math.ceil((deadline - new Date()) / (1000 * 60 * 60 * 24));
            
            return (
              <div key={contest.id} className="contest-card">
                <div className="contest-header">
                  <div className="contest-badge">{contest.category}</div>
                  {contest.status === "active" && (
                    <span className="contest-status active">Active</span>
                  )}
                </div>
                
                <h3 className="contest-title">{contest.title}</h3>
                <p className="contest-description">{contest.description}</p>
                
                <div className="contest-prize">
                  <span className="prize-icon">🏆</span>
                  <span className="prize-text">{contest.prize}</span>
                </div>

                <div className="contest-stats">
                  <div className="contest-stat">
                    <span className="stat-icon">👥</span>
                    <span>{contest.participants} Participants</span>
                  </div>
                  <div className="contest-stat">
                    <span className="stat-icon">⏰</span>
                    <span>{daysLeft} Days Left</span>
                  </div>
                </div>

                <div className="contest-actions">
                  <button 
                    className="btn btn-primary"
                    onClick={() => handleParticipate(contest)}
                  >
                    Participate
                  </button>
                  <button 
                    className="btn btn-secondary"
                    onClick={() => handleVote(contest.id)}
                  >
                    Vote
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="contests-cta">
          <h3>Have an idea for a contest?</h3>
          <p>Suggest new contest categories and help shape our community challenges!</p>
          <button 
            className="btn btn-primary"
            onClick={() => shareToWhatsApp("I have a contest idea!", window.location.href)}
          >
            Suggest Contest
          </button>
        </div>
      </div>
    </section>
  );
};

export default ContestsChallenges;

