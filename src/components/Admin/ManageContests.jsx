// src/components/Admin/ManageContests.jsx
import React, { useState, useEffect } from "react";
import { getContests, addContest, updateContest, deleteContest } from "../../utils/dataManager";

const ManageContests = () => {
  const [contests, setContests] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingContest, setEditingContest] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    prize: "",
    deadline: "",
    status: "active"
  });

  useEffect(() => {
    loadContests();
  }, []);

  const loadContests = () => {
    setContests(getContests());
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingContest) {
      updateContest(editingContest.id, formData);
    } else {
      addContest({
        ...formData,
        participants: 0
      });
    }
    
    resetForm();
    loadContests();
  };

  const handleEdit = (contest) => {
    setEditingContest(contest);
    setFormData({
      title: contest.title || "",
      category: contest.category || "",
      description: contest.description || "",
      prize: contest.prize || "",
      deadline: contest.deadline || "",
      status: contest.status || "active"
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this contest?")) {
      deleteContest(id);
      loadContests();
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      category: "",
      description: "",
      prize: "",
      deadline: "",
      status: "active"
    });
    setEditingContest(null);
    setShowForm(false);
  };

  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2>Manage Contests</h2>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Cancel" : "+ Add New Contest"}
        </button>
      </div>

      {showForm && (
        <div className="admin-form-card">
          <h3>{editingContest ? "Edit Contest" : "Add New Contest"}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Category *</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Exterior">Exterior</option>
                  <option value="Interior">Interior</option>
                  <option value="Performance">Performance</option>
                  <option value="Adventure">Adventure</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Description *</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                rows="3"
                required
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Prize *</label>
                <input
                  type="text"
                  value={formData.prize}
                  onChange={(e) => setFormData({...formData, prize: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Deadline *</label>
                <input
                  type="date"
                  value={formData.deadline}
                  onChange={(e) => setFormData({...formData, deadline: e.target.value})}
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label>Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
              >
                <option value="active">Active</option>
                <option value="ended">Ended</option>
              </select>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {editingContest ? "Update" : "Create"}
              </button>
              <button type="button" className="btn btn-secondary" onClick={resetForm}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="admin-cards-grid">
        {contests.map((contest) => (
          <div key={contest.id} className="admin-card">
            <div className="admin-card-header">
              <h3>{contest.title}</h3>
              <span className={`status-badge ${contest.status}`}>{contest.status}</span>
            </div>
            <p><strong>Category:</strong> {contest.category}</p>
            <p><strong>Prize:</strong> {contest.prize}</p>
            <p><strong>Deadline:</strong> {new Date(contest.deadline).toLocaleDateString()}</p>
            <p><strong>Participants:</strong> {contest.participants || 0}</p>
            <div className="admin-card-actions">
              <button 
                className="btn btn-primary btn-small"
                onClick={() => handleEdit(contest)}
              >
                Edit
              </button>
              <button 
                className="btn btn-secondary btn-small"
                onClick={() => handleDelete(contest.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageContests;

