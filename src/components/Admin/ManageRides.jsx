// src/components/Admin/ManageRides.jsx
import React, { useState, useEffect } from "react";
import { getRides, addRide, updateRide, deleteRide } from "../../utils/dataManager";

const ManageRides = () => {
  const [rides, setRides] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingRide, setEditingRide] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    time: "",
    location: "",
    route: "",
    distance: "",
    maxParticipants: 50,
    description: "",
    image: ""
  });

  useEffect(() => {
    loadRides();
  }, []);

  const loadRides = () => {
    setRides(getRides());
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingRide) {
      updateRide(editingRide.id, formData);
    } else {
      addRide({
        ...formData,
        participants: 0
      });
    }
    
    resetForm();
    loadRides();
  };

  const handleEdit = (ride) => {
    setEditingRide(ride);
    setFormData({
      title: ride.title || "",
      date: ride.date || "",
      time: ride.time || "",
      location: ride.location || "",
      route: ride.route || "",
      distance: ride.distance || "",
      maxParticipants: ride.maxParticipants || 50,
      description: ride.description || "",
      image: ride.image || ""
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this ride?")) {
      deleteRide(id);
      loadRides();
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      date: "",
      time: "",
      location: "",
      route: "",
      distance: "",
      maxParticipants: 50,
      description: "",
      image: ""
    });
    setEditingRide(null);
    setShowForm(false);
  };

  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2>Manage Events & Rides</h2>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Cancel" : "+ Add New Ride"}
        </button>
      </div>

      {showForm && (
        <div className="admin-form-card">
          <h3>{editingRide ? "Edit Ride" : "Add New Ride"}</h3>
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
                <label>Date *</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Time *</label>
                <input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({...formData, time: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Location *</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Route</label>
                <input
                  type="text"
                  value={formData.route}
                  onChange={(e) => setFormData({...formData, route: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Distance</label>
                <input
                  type="text"
                  value={formData.distance}
                  onChange={(e) => setFormData({...formData, distance: e.target.value})}
                  placeholder="e.g., 120 km"
                />
              </div>
            </div>
            <div className="form-group">
              <label>Max Participants</label>
              <input
                type="number"
                value={formData.maxParticipants}
                onChange={(e) => setFormData({...formData, maxParticipants: parseInt(e.target.value)})}
                min="1"
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                rows="3"
              />
            </div>
            <div className="form-group">
              <label>Image URL</label>
              <input
                type="url"
                value={formData.image}
                onChange={(e) => setFormData({...formData, image: e.target.value})}
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {editingRide ? "Update" : "Create"}
              </button>
              <button type="button" className="btn btn-secondary" onClick={resetForm}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="admin-cards-grid">
        {rides.map((ride) => (
          <div key={ride.id} className="admin-card">
            <h3>{ride.title}</h3>
            <p>📅 {new Date(ride.date).toLocaleDateString()}</p>
            <p>📍 {ride.location}</p>
            <p>🛣️ {ride.route}</p>
            <div className="admin-card-actions">
              <button 
                className="btn btn-primary btn-small"
                onClick={() => handleEdit(ride)}
              >
                Edit
              </button>
              <button 
                className="btn btn-secondary btn-small"
                onClick={() => handleDelete(ride.id)}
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

export default ManageRides;

