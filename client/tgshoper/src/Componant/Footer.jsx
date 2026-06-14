import React from "react";
import { Link } from "react-router-dom";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h3 className="footer-brand">TG-Shopers</h3>
          <p className="footer-text">
            Your trusted destination for fashion, lifestyle & everyday needs.
          </p>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <p><strong>Name:</strong> Tanisha Gokhale</p>
          <p><strong>Phone:</strong> +91 7559227187</p>
          <p><strong>Email:</strong> tanishagokhale27@gmail.com</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/home">Home</Link></li>
            <li><Link to="/Mens">Mens</Link></li>
            <li><Link to="/Womens">Womens</Link></li>
            <li><Link to="/Kids">Kids</Link></li>
            <li><Link to="/cart">Cart</Link></li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} TG-Shopers | All Rights Reserved
      </div>
    </footer>
  );
}
