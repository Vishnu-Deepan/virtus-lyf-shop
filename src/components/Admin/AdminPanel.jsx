// src/components/Admin/AdminPanel.jsx
import React, { useState } from "react";
import { isAdmin } from "../../utils/auth";
import AdminSidebar from "./AdminSidebar";
import ManageSubmissions from "./ManageSubmissions";
import ManageRides from "./ManageRides";
import ManageContests from "./ManageContests";
import ManageProducts from "./ManageProducts";
import AdminStats from "./AdminStats";
import "./AdminPanel.css";

const AdminPanel = () => {
  const [activeSection, setActiveSection] = useState("submissions");

  if (!isAdmin()) {
    window.location.href = "/login";
    return null;
  }

  const renderSection = () => {
    switch (activeSection) {
      case "submissions":
        return <ManageSubmissions />;
      case "rides":
        return <ManageRides />;
      case "contests":
        return <ManageContests />;
      case "products":
        return <ManageProducts />;
      case "stats":
        return <AdminStats />;
      default:
        return <ManageSubmissions />;
    }
  };

  return (
    <div className="admin-container">
      <AdminSidebar 
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />
      <div className="admin-main">
        <div className="admin-header">
          <h1 className="admin-title">Admin Panel</h1>
          <div className="admin-badge">⚙️ Administrator</div>
        </div>
        <div className="admin-content">
          {renderSection()}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;

