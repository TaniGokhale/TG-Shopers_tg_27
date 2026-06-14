import React from "react";
import { useCart } from "./AddtoCard";

export default function Cards({ data }) {
  const { addToCart } = useCart();

  return (
    <div style={{ width: "250px", boxShadow: "0 0 5px #ccc", padding: "10px" }}>
      <img src={data.image} alt="" width="100%" />
      <h4>{data.title}</h4>
      <p>₹{data.price}</p>
      <button onClick={() => addToCart(data)}>
        ADD TO CART
      </button>
    </div>
  );
}
