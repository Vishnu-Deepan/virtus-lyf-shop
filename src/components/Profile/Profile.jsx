// src/components/Profile/Profile.jsx
import React, { useState, useEffect } from "react";
import { getCurrentUser } from "../../utils/auth";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

const Profile = () => {
  const user = getCurrentUser();
  const navigate = useNavigate();
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    location: user?.location || "",
    carModel: user?.carModel || "",
    bio: user?.bio || ""
  });

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  if (!user) return null;

  const handleSave = () => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const userIndex = users.findIndex(u => u.id === user.id);
    
    if (userIndex !== -1) {
      users[userIndex] = { ...users[userIndex], ...formData };
      localStorage.setItem("users", JSON.stringify(users));
      
      const updatedUser = { ...user, ...formData };
      localStorage.setItem("user", JSON.stringify(updatedUser));
    }
    
    setEditMode(false);
    alert("Profile updated successfully!");
    window.location.reload();
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <button className="back-btn" onClick={() => navigate("/dashboard")}>
          ← Back to Dashboard
        </button>
        <h1>My Profile</h1>
      </div>

      <div className="profile-content">
        <div className="profile-card">
          <div className="profile-avatar">
            <div className="avatar-circle">
              {user.name.charAt(0).toUpperCase()}
            </div>
            {editMode && (
              <button className="change-avatar-btn">Change Photo</button>
            )}
          </div>

          <div className="profile-info">
            {editMode ? (
              <>
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    disabled
                  />
                  <small>Email cannot be changed</small>
                </div>
                <div className="form-group">
                  <label>Location</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    placeholder="e.g., Mumbai"
                  />
                </div>
                <div className="form-group">
                  <label>Car Model</label>
                  <input
                    type="text"
                    value={formData.carModel}
                    onChange={(e) => setFormData({...formData, carModel: e.target.value})}
                    placeholder="e.g., Virtus GT"
                  />
                </div>
                <div className="form-group">
                  <label>Bio</label>
                  <textarea
                    value={formData.bio}
                    onChange={(e) => setFormData({...formData, bio: e.target.value})}
                    rows="4"
                    placeholder="Tell us about yourself..."
                  />
                </div>
                <div className="profile-actions">
                  <button className="btn btn-primary" onClick={handleSave}>
                    Save Changes
                  </button>
                  <button 
                    className="btn btn-secondary"
                    onClick={() => {
                      setEditMode(false);
                      setFormData({
                        name: user.name || "",
                        email: user.email || "",
                        location: user.location || "",
                        carModel: user.carModel || "",
                        bio: user.bio || ""
                      });
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <h2>{user.name}</h2>
                <p className="profile-email">{user.email}</p>
                {user.location && <p className="profile-location">📍 {user.location}</p>}
                {user.carModel && <p className="profile-car">🚗 {user.carModel}</p>}
                {user.bio && <p className="profile-bio">{user.bio}</p>}
                <button 
                  className="btn btn-primary"
                  onClick={() => setEditMode(true)}
                >
                  Edit Profile
                </button>
              </>
            )}
          </div>
        </div>

        <div className="profile-stats-card">
          <h3>Account Statistics</h3>
          <div className="profile-stats-grid">
            <div className="profile-stat">
              <div className="stat-value">{user.stats?.modsUploaded || 0}</div>
              <div className="stat-label">Mods Uploaded</div>
            </div>
            <div className="profile-stat">
              <div className="stat-value">{user.stats?.ridesAttended || 0}</div>
              <div className="stat-label">Rides Attended</div>
            </div>
            <div className="profile-stat">
              <div className="stat-value">{user.stats?.badgesEarned?.length || 0}</div>
              <div className="stat-label">Badges Earned</div>
            </div>
            <div className="profile-stat">
              <div className="stat-value">{user.stats?.kmDriven || 0}</div>
              <div className="stat-label">KM Driven</div>
            </div>
          </div>
        </div>

        <div className="profile-activity-card">
          <h3>Recent Activity</h3>
          <div className="activity-list">
            <div className="activity-item">
              <span className="activity-icon">📅</span>
              <div className="activity-content">
                <p>Joined Virtus Lyf</p>
                <span className="activity-date">
                  {new Date(user.createdAt || Date.now()).toLocaleDateString()}
                </span>
              </div>
            </div>
            {/* Add more activity items based on user actions */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

