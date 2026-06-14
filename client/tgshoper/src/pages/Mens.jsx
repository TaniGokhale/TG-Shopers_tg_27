import React, { useEffect, useState } from "react";
import Navbar from "../Componant/Navbar.jsx";
import Corosal from "../Componant/Corosal.jsx";
import Container from "../Componant/Container.jsx";
import Sidebar from "../Componant/sidebar.jsx";

export default function Mens() {
  const [data, setData] = useState([]);
  const [originalData, setOriginalData] = useState([]);

  const images = [
    "https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/a2a09b43f88343de.jpeg?q=60",
    "https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/5002bba1130c1527.jpg?q=60",
    "https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/3b8351d48612fe3d.jpg?q=60",
  ];

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    const res = await fetch("http://localhost:2000/api/men"); // 👈 change
    const result = await res.json();
    setData(result);
    setOriginalData(result);
  }

  const sortLowHigh = () => {
    const sorted = [...data].sort((a, b) => a.price - b.price);
    setData(sorted);
  };

  const sortHighLow = () => {
    const sorted = [...data].sort((a, b) => b.price - a.price);
    setData(sorted);
  };

  const sortLatest = () => {
    const sorted = [...data].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
    setData(sorted);
  };

  const filterCategory = (type) => {
    if (type === "all") {
      setData(originalData);
    } else {
      const filtered = originalData.filter(
        (item) => item.type === type
      );
      setData(filtered);
    }
  };

  return (
    <>
      <Navbar />

      <Corosal data={images} />

      <div style={{ display: "flex" }}>
        <Sidebar
          onPriceLowHigh={sortLowHigh}
          onPriceHighLow={sortHighLow}
          onLatest={sortLatest}
          onCategoryFilter={filterCategory}
        />

        <div style={{ flex: 1, padding: "20px" }}>
          <h1>MENS CATEGORY</h1>
          <Container data={data} />
        </div>
      </div>
    </>
  );
}
