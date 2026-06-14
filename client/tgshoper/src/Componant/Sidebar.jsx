import React from "react";

export default function Sidebar({
  onPriceLowHigh,
  onPriceHighLow,
  onLatest,
  onCategoryFilter
}) {
  return (
    <div
      style={{
        width: "220px",
        padding: "15px",
        borderRight: "1px solid #ddd"
      }}
    >
      <h3>Sort By</h3>

      <button onClick={onPriceLowHigh} style={btn}>
        Price: Low → High
      </button>

      <button onClick={onPriceHighLow} style={btn}>
        Price: High → Low
      </button>

      <button onClick={onLatest} style={btn}>
        Latest Products
      </button>

      <h3 style={{ marginTop: "20px" }}>Category</h3>

      <button onClick={() => onCategoryFilter("shirt")} style={btn}>
        Shirt
      </button>

      <button onClick={() => onCategoryFilter("jeans")} style={btn}>
        Jeans
      </button>

      <button onClick={() => onCategoryFilter("tshirt")} style={btn}>
        T-Shirt
      </button>

      <button onClick={() => onCategoryFilter("all")} style={btn}>
        Clear Filter
      </button>
    </div>
  );
}

const btn = {
  display: "block",
  width: "100%",
  margin: "8px 0",
  padding: "8px",
  cursor: "pointer"
};
