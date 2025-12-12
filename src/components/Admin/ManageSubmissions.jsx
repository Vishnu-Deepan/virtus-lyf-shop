// src/components/Admin/ManageSubmissions.jsx
import React, { useState, useEffect } from "react";
import { getSubmissions, updateSubmission, deleteSubmission } from "../../utils/dataManager";

const ManageSubmissions = () => {
  const [submissions, setSubmissions] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    loadSubmissions();
  }, [filter]);

  const loadSubmissions = () => {
    const all = getSubmissions();
    const filtered = filter === "all" 
      ? all 
      : all.filter(s => s.status === filter);
    setSubmissions(filtered);
  };

  const handleApprove = (id) => {
    updateSubmission(id, { status: "approved" });
    loadSubmissions();
  };

  const handleReject = (id) => {
    updateSubmission(id, { status: "rejected" });
    loadSubmissions();
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this submission?")) {
      deleteSubmission(id);
      loadSubmissions();
    }
  };

  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2>Manage Submissions</h2>
        <div className="admin-filters">
          <button 
            className={`filter-btn ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button 
            className={`filter-btn ${filter === "pending" ? "active" : ""}`}
            onClick={() => setFilter("pending")}
          >
            Pending
          </button>
          <button 
            className={`filter-btn ${filter === "approved" ? "active" : ""}`}
            onClick={() => setFilter("approved")}
          >
            Approved
          </button>
          <button 
            className={`filter-btn ${filter === "rejected" ? "active" : ""}`}
            onClick={() => setFilter("rejected")}
          >
            Rejected
          </button>
        </div>
      </div>

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>User</th>
              <th>Location</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {submissions.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-table">No submissions found</td>
              </tr>
            ) : (
              submissions.map((submission) => (
                <tr key={submission.id}>
                  <td>{submission.title}</td>
                  <td>{submission.userName}</td>
                  <td>{submission.location}</td>
                  <td>
                    <span className={`status-badge ${submission.status}`}>
                      {submission.status}
                    </span>
                  </td>
                  <td>{new Date(submission.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div className="admin-actions">
                      {submission.status === "pending" && (
                        <>
                          <button 
                            className="btn-approve"
                            onClick={() => handleApprove(submission.id)}
                          >
                            ✓ Approve
                          </button>
                          <button 
                            className="btn-reject"
                            onClick={() => handleReject(submission.id)}
                          >
                            ✗ Reject
                          </button>
                        </>
                      )}
                      <button 
                        className="btn-delete"
                        onClick={() => handleDelete(submission.id)}
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageSubmissions;

