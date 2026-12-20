import React from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Mail } from "lucide-react";
import "./ForgotPassword.css";

function ForgotPassword() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Password reset feature will be connected with backend.");
  };

  return (
    <div className="forgot-container">
      <div className="forgot-card">

        <div className="forgot-logo">
          <ShoppingBag size={35} />
          <h1>ShopEasy</h1>
        </div>

        <div className="forgot-icon">
          <Mail size={30} />
        </div>

        <h2>Forgot Password?</h2>
        <p>Don't worry! Enter your email address to reset your password.</p>

        <form onSubmit={handleSubmit}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your registered email"
            required
          />

          <button type="submit">
            Send Reset Link
          </button>
        </form>

        <div className="back-login">
          <Link to="/login">← Back to Login</Link>
        </div>

      </div>
    </div>
  );
}

export default ForgotPassword;