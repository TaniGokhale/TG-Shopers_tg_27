import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    if (password === "admin123") {
      setShowModal(false);
      navigate("/admin");
    } else {
      alert("Wrong Admin Password");
    }
  };

  return (
    <>
      <div className={`dashboard-wrapper ${showModal ? "blur-bg" : ""}`}>

\        <h1 className="site-title">TG-SHOPERS</h1>
        <p className="tagline">
          Your trusted destination for smart & easy online shopping
        </p>

\        <Link to="/User">
          <button className="main-user-btn">Start Shopping</button>
        </Link>

\        <div className="seller-section">
          <p>Want to sell your products with us or manage your store?</p>
          <button
            className="admin-link-btn"
            onClick={() => setShowModal(true)}
          >
            Existing sellers login here →
          </button>
        </div>

        <div className="girl-gif">
          <img
            src="https://media.baamboozle.com/uploads/images/273413/1647750276_268414_gif-url.gif"
            alt="shopping girl"
          />
        </div>

      </div>

    
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2>Admin Login</h2>

            <input
              type="password"
              placeholder="Enter Admin Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <div className="btns">
              <button className="login-btn" onClick={handleSubmit}>
                Login
              </button>
              <button
                className="cancel-btn"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
