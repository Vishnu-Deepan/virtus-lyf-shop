// src/components/Admin/AdminSidebar.jsx
import React from "react";
import { logout } from "../../utils/auth";
import { useNavigate } from "react-router-dom";

const AdminSidebar = ({ activeSection, setActiveSection }) => {
  const navigate = useNavigate();

  const menuItems = [
    { id: "submissions", label: "Submissions", icon: "📸" },
    { id: "rides", label: "Events & Rides", icon: "🛣️" },
    { id: "contests", label: "Contests", icon: "🏆" },
    { id: "products", label: "Products", icon: "🛍️" },
    { id: "stats", label: "Statistics", icon: "📊" }
  ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="admin-sidebar">
      <div className="admin-sidebar-header">
        <h2 className="admin-sidebar-logo bold-title">VIRTUS LYF</h2>
        <p className="admin-sidebar-tagline">Admin Panel</p>
      </div>

      <nav className="admin-sidebar-nav">
        {menuItems.map(item => (
          <button
            key={item.id}
            className={`admin-sidebar-item ${activeSection === item.id ? "active" : ""}`}
            onClick={() => setActiveSection(item.id)}
          >
            <span className="admin-sidebar-icon">{item.icon}</span>
            <span className="admin-sidebar-label">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="admin-sidebar-footer">
        <button
          className="admin-sidebar-item"
          onClick={() => navigate("/dashboard")}
        >
          <span className="admin-sidebar-icon">🏠</span>
          <span className="admin-sidebar-label">User Dashboard</span>
        </button>
        <button
          className="admin-sidebar-item logout-btn"
          onClick={handleLogout}
        >
          <span className="admin-sidebar-icon">🚪</span>
          <span className="admin-sidebar-label">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;

