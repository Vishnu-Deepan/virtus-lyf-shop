// src/components/Dashboard/DashboardSidebar.jsx
import React, { useState } from "react";
import { logout } from "../../utils/auth";
import { useNavigate } from "react-router-dom";

const DashboardSidebar = ({ activeModule, setActiveModule, user }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { id: "feed", label: "Community Feed", icon: "📱" },
    { id: "virtus", label: "My Virtus & Mods", icon: "🚗" },
    { id: "stats", label: "My Stats", icon: "📊" },
    { id: "events", label: "Events & Rides", icon: "🛣️" },
    { id: "contests", label: "Contests", icon: "🏆" },
    { id: "shop", label: "Shop & Merch", icon: "🛍️" }
  ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      <div className={`dashboard-sidebar ${isMobileMenuOpen ? "mobile-open" : ""}`}>
        <div className="sidebar-header">
          <h2 className="sidebar-logo bold-title">VIRTUS LYF</h2>
          <p className="sidebar-tagline">Drive the Lifestyle</p>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map(item => (
            <button
              key={item.id}
              className={`sidebar-item ${activeModule === item.id ? "active" : ""}`}
              onClick={() => {
                setActiveModule(item.id);
                setIsMobileMenuOpen(false);
              }}
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span className="sidebar-label">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button
            className="sidebar-item"
            onClick={() => navigate("/profile")}
          >
            <span className="sidebar-icon">👤</span>
            <span className="sidebar-label">Profile</span>
          </button>
          {user.isAdmin && (
            <button
              className="sidebar-item admin-link"
              onClick={() => navigate("/admin")}
            >
              <span className="sidebar-icon">⚙️</span>
              <span className="sidebar-label">Admin Panel</span>
            </button>
          )}
          <button
            className="sidebar-item logout-btn"
            onClick={handleLogout}
          >
            <span className="sidebar-icon">🚪</span>
            <span className="sidebar-label">Logout</span>
          </button>
        </div>
      </div>

      <button
        className="mobile-menu-toggle"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {isMobileMenuOpen && (
        <div 
          className="sidebar-overlay"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}
    </>
  );
};

export default DashboardSidebar;

