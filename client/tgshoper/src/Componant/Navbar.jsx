import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import Search from "./Search";
import { useCart } from "./AddtoCard";
import "../styles/Navbar.css";

export default function Navbar() {
  const { cart } = useCart();
  const user = JSON.parse(localStorage.getItem("user"));
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/home">
          <img src={logo} alt="logo" className="nav-logo" />
        </Link>
      </div>

      <div className="nav-search">
        <Search />
      </div>

      <div
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        <Link to="/Mens" onClick={() => setMenuOpen(false)}>Mens</Link>
        <Link to="/Womens" onClick={() => setMenuOpen(false)}>Womens</Link>
        <Link to="/Kids" onClick={() => setMenuOpen(false)}>Kids</Link>
        <Link to="/Others" onClick={() => setMenuOpen(false)}>Others</Link>
        <Link to="/cart" onClick={() => setMenuOpen(false)}>
          Cart ({cart.length})
        </Link>
        <span className="nav-user">
          {user ? user.name : "Guest"}
        </span>
      </div>
    </nav>
  );
}
