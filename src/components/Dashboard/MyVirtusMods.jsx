// src/components/Dashboard/MyVirtusMods.jsx
import React, { useState, useEffect } from "react";
import { getCurrentUser } from "../../utils/auth";
import { addSubmission, getSubmissions } from "../../utils/dataManager";
import { shareToWhatsApp } from "../../utils/socialShare";

const MyVirtusMods = () => {
  const user = getCurrentUser();
  const [submissions, setSubmissions] = useState([]);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    mods: "",
    beforeImage: "",
    afterImage: "",
    location: ""
  });

  useEffect(() => {
    const userSubmissions = getSubmissions().filter(s => s.userId === user.id);
    setSubmissions(userSubmissions);
  }, [user.id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newSubmission = {
      ...formData,
      userId: user.id,
      userName: user.name,
      mods: formData.mods.split(",").map(m => m.trim())
    };
    
    addSubmission(newSubmission);
    setSubmissions([...submissions, newSubmission]);
    setFormData({
      title: "",
      description: "",
      mods: "",
      beforeImage: "",
      afterImage: "",
      location: ""
    });
    setShowUploadForm(false);
    alert("Submission uploaded! Waiting for admin approval.");
  };

  return (
    <div className="dashboard-module">
      <div className="module-header">
        <h2>My Virtus & Modifications</h2>
        <button 
          className="btn btn-primary"
          onClick={() => setShowUploadForm(!showUploadForm)}
        >
          {showUploadForm ? "Cancel" : "+ Upload New"}
        </button>
      </div>

      {showUploadForm && (
        <div className="upload-form-card">
          <h3>Upload Your Virtus</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  placeholder="e.g., Complete GT Transformation"
                  required
                />
              </div>
              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  placeholder="e.g., Mumbai"
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Tell us about your Virtus transformation..."
                rows="4"
                required
              />
            </div>
            <div className="form-group">
              <label>Modifications (comma separated)</label>
              <input
                type="text"
                value={formData.mods}
                onChange={(e) => setFormData({...formData, mods: e.target.value})}
                placeholder="e.g., Body Kit, Alloy Wheels, ECU Tune"
                required
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Before Image URL</label>
                <input
                  type="url"
                  value={formData.beforeImage}
                  onChange={(e) => setFormData({...formData, beforeImage: e.target.value})}
                  placeholder="https://..."
                />
              </div>
              <div className="form-group">
                <label>After Image URL</label>
                <input
                  type="url"
                  value={formData.afterImage}
                  onChange={(e) => setFormData({...formData, afterImage: e.target.value})}
                  placeholder="https://..."
                  required
                />
              </div>
            </div>
            <button type="submit" className="btn btn-primary">Submit</button>
          </form>
        </div>
      )}

      <div className="submissions-grid">
        {submissions.length === 0 ? (
          <div className="empty-state">
            <p>No submissions yet. Upload your first Virtus transformation!</p>
          </div>
        ) : (
          submissions.map((submission, idx) => (
            <div key={idx} className="submission-card">
              <div className="submission-images">
                {submission.beforeImage && (
                  <img src={submission.beforeImage} alt="Before" />
                )}
                {submission.afterImage && (
                  <img src={submission.afterImage} alt="After" />
                )}
              </div>
              <div className="submission-content">
                <h3>{submission.title}</h3>
                <p className="submission-location">📍 {submission.location}</p>
                <p className="submission-description">{submission.description}</p>
                <div className="submission-mods">
                  {submission.mods.map((mod, i) => (
                    <span key={i} className="mod-tag">{mod}</span>
                  ))}
                </div>
                <div className="submission-status">
                  <span className={`status-badge ${submission.status}`}>
                    {submission.status === "pending" ? "⏳ Pending Approval" : 
                     submission.status === "approved" ? "✓ Approved" : "✗ Rejected"}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MyVirtusMods;

