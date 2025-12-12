// src/components/PollsQuizzes.jsx
import React, { useState } from "react";

const polls = [
  {
    id: 1,
    question: "What's your favorite Virtus modification?",
    options: [
      { id: 1, text: "Body Kits", votes: 245 },
      { id: 2, text: "Alloy Wheels", votes: 189 },
      { id: 3, text: "ECU Tune", votes: 156 },
      { id: 4, text: "Interior Upgrades", votes: 134 }
    ],
    totalVotes: 724
  },
  {
    id: 2,
    question: "Which city should host the next mega ride?",
    options: [
      { id: 1, text: "Mumbai", votes: 312 },
      { id: 2, text: "Delhi", votes: 289 },
      { id: 3, text: "Bangalore", votes: 267 },
      { id: 4, text: "Pune", votes: 198 }
    ],
    totalVotes: 1066
  }
];

const quizzes = [
  {
    id: 1,
    title: "Virtus GT Specs Quiz",
    questions: 5,
    participants: 450,
    description: "Test your knowledge about the Virtus GT specifications!"
  },
  {
    id: 2,
    title: "Volkswagen History",
    questions: 10,
    participants: 320,
    description: "How well do you know Volkswagen's heritage?"
  }
];

const PollsQuizzes = () => {
  const [votedPolls, setVotedPolls] = useState([]);
  const [activeTab, setActiveTab] = useState("polls");

  const handleVote = (pollId, optionId) => {
    if (votedPolls.includes(pollId)) {
      alert("You've already voted in this poll!");
      return;
    }
    setVotedPolls([...votedPolls, pollId]);
    alert("Thank you for voting!");
  };

  const calculatePercentage = (votes, total) => {
    return total > 0 ? ((votes / total) * 100).toFixed(1) : 0;
  };

  return (
    <section className="polls-quizzes-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="bold-title section-title">Polls & Quizzes</h2>
          <p className="section-subtitle">
            Have your say and test your knowledge about Virtus and Volkswagen
          </p>
        </div>

        <div className="polls-quizzes-tabs">
          <button 
            className={`pq-tab ${activeTab === "polls" ? "active" : ""}`}
            onClick={() => setActiveTab("polls")}
          >
            Community Polls
          </button>
          <button 
            className={`pq-tab ${activeTab === "quizzes" ? "active" : ""}`}
            onClick={() => setActiveTab("quizzes")}
          >
            Trivia Quizzes
          </button>
        </div>

        {activeTab === "polls" && (
          <div className="polls-list">
            {polls.map((poll) => {
              const hasVoted = votedPolls.includes(poll.id);
              return (
                <div key={poll.id} className="poll-card">
                  <h3 className="poll-question">{poll.question}</h3>
                  <div className="poll-options">
                    {poll.options.map((option) => {
                      const percentage = calculatePercentage(option.votes, poll.totalVotes);
                      return (
                        <div key={option.id} className="poll-option">
                          <button
                            className={`poll-option-btn ${hasVoted ? "voted" : ""}`}
                            onClick={() => !hasVoted && handleVote(poll.id, option.id)}
                            disabled={hasVoted}
                          >
                            <span className="option-text">{option.text}</span>
                            {hasVoted && (
                              <span className="option-stats">
                                <span className="option-votes">{option.votes} votes</span>
                                <span className="option-percentage">{percentage}%</span>
                              </span>
                            )}
                          </button>
                          {hasVoted && (
                            <div className="poll-bar">
                              <div 
                                className="poll-bar-fill"
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <div className="poll-footer">
                    <span className="poll-total">{poll.totalVotes} total votes</span>
                    {hasVoted && <span className="poll-voted-badge">✓ You voted</span>}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === "quizzes" && (
          <div className="quizzes-grid">
            {quizzes.map((quiz) => (
              <div key={quiz.id} className="quiz-card">
                <div className="quiz-icon">📝</div>
                <h3 className="quiz-title">{quiz.title}</h3>
                <p className="quiz-description">{quiz.description}</p>
                <div className="quiz-stats">
                  <span>❓ {quiz.questions} Questions</span>
                  <span>👥 {quiz.participants} Participants</span>
                </div>
                <button className="btn btn-primary">Take Quiz</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default PollsQuizzes;

