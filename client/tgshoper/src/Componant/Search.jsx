import React from "react";
import { FaSearch } from "react-icons/fa";
import "../styles/Search.css";

export default function Search() {
  return (
    <div className="search-box">
      <input type="text" placeholder="Search for products..." />
      <button>
        <FaSearch />
      </button>
    </div>
  );
}
