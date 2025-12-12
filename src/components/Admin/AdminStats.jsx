// src/components/Admin/AdminStats.jsx
import React, { useEffect, useState } from "react";
import { getSubmissions, getRides, getContests, getProducts } from "../../utils/dataManager";

const AdminStats = () => {
  const [stats, setStats] = useState({
    totalSubmissions: 0,
    pendingSubmissions: 0,
    approvedSubmissions: 0,
    totalRides: 0,
    totalContests: 0,
    totalProducts: 0
  });

  useEffect(() => {
    const submissions = getSubmissions();
    const rides = getRides();
    const contests = getContests();
    const products = getProducts();

    setStats({
      totalSubmissions: submissions.length,
      pendingSubmissions: submissions.filter(s => s.status === "pending").length,
      approvedSubmissions: submissions.filter(s => s.status === "approved").length,
      totalRides: rides.length,
      totalContests: contests.length,
      totalProducts: products.length
    });
  }, []);

  return (
    <div className="admin-section">
      <h2>Statistics & Analytics</h2>
      
      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="admin-stat-icon">📸</div>
          <div className="admin-stat-value">{stats.totalSubmissions}</div>
          <div className="admin-stat-label">Total Submissions</div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon">⏳</div>
          <div className="admin-stat-value">{stats.pendingSubmissions}</div>
          <div className="admin-stat-label">Pending Approval</div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon">✓</div>
          <div className="admin-stat-value">{stats.approvedSubmissions}</div>
          <div className="admin-stat-label">Approved</div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon">🛣️</div>
          <div className="admin-stat-value">{stats.totalRides}</div>
          <div className="admin-stat-label">Total Rides</div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon">🏆</div>
          <div className="admin-stat-value">{stats.totalContests}</div>
          <div className="admin-stat-label">Active Contests</div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon">🛍️</div>
          <div className="admin-stat-value">{stats.totalProducts}</div>
          <div className="admin-stat-label">Products</div>
        </div>
      </div>
    </div>
  );
};

export default AdminStats;

