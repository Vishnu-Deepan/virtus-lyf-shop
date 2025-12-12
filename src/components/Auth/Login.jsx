// src/components/Auth/Login.jsx
import React, { useState } from "react";
import { login } from "../../utils/auth";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    const result = login(email, password);
    
    if (result.success) {
      setTimeout(() => {
        if (result.user.isAdmin) {
          navigate("/admin");
        } else {
          navigate("/dashboard");
        }
      }, 500);
    } else {
      setError(result.error);
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-logo bold-title">VIRTUS LYF</h1>
          <p className="auth-subtitle">Drive the Lifestyle</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@virtuslyf.com"
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button 
            type="submit" 
            className="btn btn-primary btn-full"
            disabled={isLoading}
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Don't have an account?{" "}
            <a href="/signup" className="auth-link">Sign up</a>
          </p>
          <p className="auth-hint">
            Admin: admin@virtuslyf.com / Virtus2003
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

