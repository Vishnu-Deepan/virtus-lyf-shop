// src/components/Admin/ManageProducts.jsx
import React, { useState, useEffect } from "react";
import { getProducts, addProduct, updateProduct, deleteProduct } from "../../utils/dataManager";

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    price: "",
    whatsappLink: "",
    image: ""
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    setProducts(getProducts());
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingProduct) {
      updateProduct(editingProduct.id, formData);
    } else {
      addProduct(formData);
    }
    
    resetForm();
    loadProducts();
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      title: product.title || "",
      description: product.description || "",
      category: product.category || "",
      price: product.price || "",
      whatsappLink: product.whatsappLink || "",
      image: product.image || ""
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      deleteProduct(id);
      loadProducts();
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      category: "",
      price: "",
      whatsappLink: "",
      image: ""
    });
    setEditingProduct(null);
    setShowForm(false);
  };

  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2>Manage Products</h2>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Cancel" : "+ Add New Product"}
        </button>
      </div>

      {showForm && (
        <div className="admin-form-card">
          <h3>{editingProduct ? "Edit Product" : "Add New Product"}</h3>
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
                  <option value="Exterior Mods">Exterior Mods</option>
                  <option value="Interior Upgrades">Interior Upgrades</option>
                  <option value="GT Accessories">GT Accessories</option>
                  <option value="Detailing & Care">Detailing & Care</option>
                  <option value="Merch">Merch</option>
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
                <label>Price</label>
                <input
                  type="text"
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: e.target.value})}
                  placeholder="e.g., ₹5,000"
                />
              </div>
              <div className="form-group">
                <label>WhatsApp Link *</label>
                <input
                  type="url"
                  value={formData.whatsappLink}
                  onChange={(e) => setFormData({...formData, whatsappLink: e.target.value})}
                  placeholder="https://wa.me/c/..."
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label>Image URL</label>
              <input
                type="url"
                value={formData.image}
                onChange={(e) => setFormData({...formData, image: e.target.value})}
                placeholder="https://..."
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {editingProduct ? "Update" : "Create"}
              </button>
              <button type="button" className="btn btn-secondary" onClick={resetForm}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="admin-cards-grid">
        {products.length === 0 ? (
          <div className="empty-state">
            <p>No products yet. Add your first product!</p>
          </div>
        ) : (
          products.map((product) => (
            <div key={product.id} className="admin-card">
              {product.image && (
                <img src={product.image} alt={product.title} className="admin-card-image" />
              )}
              <h3>{product.title}</h3>
              <p><strong>Category:</strong> {product.category}</p>
              {product.price && <p><strong>Price:</strong> {product.price}</p>}
              <div className="admin-card-actions">
                <button 
                  className="btn btn-primary btn-small"
                  onClick={() => handleEdit(product)}
                >
                  Edit
                </button>
                <button 
                  className="btn btn-secondary btn-small"
                  onClick={() => handleDelete(product.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ManageProducts;

