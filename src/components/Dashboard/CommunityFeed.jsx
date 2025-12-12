// src/components/Dashboard/CommunityFeed.jsx
import React, { useEffect, useState } from "react";
import { getSubmissions } from "../../utils/dataManager";
import { shareToWhatsApp, shareToInstagram, shareToFacebook } from "../../utils/socialShare";

const CommunityFeed = () => {
  const [feedItems, setFeedItems] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const submissions = getSubmissions().filter(s => s.status === "approved");
    setFeedItems(submissions);
  }, []);

  const filteredItems = filter === "all" 
    ? feedItems 
    : feedItems.filter(item => item.mods?.some(mod => mod.toLowerCase().includes(filter)));

  const handleShare = (item, platform) => {
    const text = `Check out this amazing Virtus transformation: ${item.title}`;
    const url = window.location.href;
    
    switch(platform) {
      case 'whatsapp':
        shareToWhatsApp(text, url);
        break;
      case 'instagram':
        shareToInstagram(item.afterImage || item.beforeImage, text);
        break;
      case 'facebook':
        shareToFacebook(url, text);
        break;
    }
  };

  return (
    <div className="dashboard-module">
      <div className="module-header">
        <h2>Community Feed</h2>
        <div className="feed-filters">
          <button 
            className={`filter-btn ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button 
            className={`filter-btn ${filter === "exterior" ? "active" : ""}`}
            onClick={() => setFilter("exterior")}
          >
            Exterior
          </button>
          <button 
            className={`filter-btn ${filter === "interior" ? "active" : ""}`}
            onClick={() => setFilter("interior")}
          >
            Interior
          </button>
          <button 
            className={`filter-btn ${filter === "performance" ? "active" : ""}`}
            onClick={() => setFilter("performance")}
          >
            Performance
          </button>
        </div>
      </div>

      <div className="feed-grid">
        {filteredItems.length === 0 ? (
          <div className="empty-state">
            <p>No approved submissions yet. Be the first to share your Virtus!</p>
          </div>
        ) : (
          filteredItems.map((item, idx) => (
            <div key={idx} className="feed-card">
              <div className="feed-images">
                {item.beforeImage && (
                  <div className="feed-image-container">
                    <img src={item.beforeImage} alt="Before" />
                    <span className="image-label">Before</span>
                  </div>
                )}
                {item.afterImage && (
                  <div className="feed-image-container">
                    <img src={item.afterImage} alt="After" />
                    <span className="image-label">After</span>
                  </div>
                )}
              </div>
              <div className="feed-content">
                <div className="feed-header">
                  <h3>{item.title}</h3>
                  <span className="feed-location">📍 {item.location}</span>
                </div>
                <p className="feed-author">By {item.userName}</p>
                <p className="feed-description">{item.description}</p>
                <div className="feed-mods">
                  {item.mods?.map((mod, i) => (
                    <span key={i} className="mod-tag-small">{mod}</span>
                  ))}
                </div>
                <div className="feed-actions">
                  <button 
                    className="share-btn-small"
                    onClick={() => handleShare(item, 'whatsapp')}
                  >
                    💬 Share
                  </button>
                  <button 
                    className="share-btn-small"
                    onClick={() => handleShare(item, 'instagram')}
                  >
                    📷 Instagram
                  </button>
                  <button 
                    className="share-btn-small"
                    onClick={() => handleShare(item, 'facebook')}
                  >
                    📘 Facebook
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CommunityFeed;

