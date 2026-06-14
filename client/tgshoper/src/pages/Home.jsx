import React, { useEffect, useState } from "react";
import Corosal from "../Componant/Corosal.jsx";
import Container from "../Componant/Container.jsx";
import Navbar from "../Componant/Navbar.jsx";
import "../styles/Home.css";

export default function Home() {
  const [homeData, setHomeData] = useState([]);

  useEffect(() => {
    getHomeData();
  }, []);

  async function getHomeData() {
    let res = await fetch("http://localhost:2000/api/Home");
    let data = await res.json();
    setHomeData(data);
  }

  const heroImages = [
    "https://target.scene7.com/is/image/Target/GUEST_579e040e-2f54-4675-8532-0c195c02cbce?wid=2160&qlt=80&fmt=webp"
  ];

  return (
    <>
      <Navbar />

     
      <section className="hero-section">
        <Corosal data={heroImages} />
      </section>

     
      <section className="promo-section">
        <div className="promo-card">
          <h2>New Season Arrivals</h2>
          <p>Check out the latest trends</p>
        </div>

        <div className="promo-card">
          <h2>Best Deals</h2>
          <p>Up to 50% off</p>
        </div>

        <div className="promo-card">
          <h2>Premium Quality</h2>
          <p>Trusted brands only</p>
        </div>
      </section>

     
      <section className="category-header">
        <h1>Shop By Category</h1>
        <p>Explore products curated just for you</p>
      </section>

<section className="category-blocks">

  <div className="category-grid">
    <a href="/Mens" className="category-card">
      <img
        src="https://images.unsplash.com/photo-1521334884684-d80222895322"
        alt="Men"
      />
      <div className="overlay"></div>
    </a>

    <a href="/Womens" className="category-card">
      <img
        src="https://images.unsplash.com/photo-1520975916090-3105956dac38"
        alt="Women"
      />
      <div className="overlay"></div>
    </a>

    <a href="/kids" className="category-card">
      <img
        src="https://images.unsplash.com/photo-1604467794349-0b74285de7e7"
        alt="Kids"
      />
      <div className="overlay"></div>
    </a>

    <a href="/others" className="category-card">
      <img
        src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f"
        alt="Others"
      />
      <div className="overlay"></div>
    </a>
  </div>
</section>


      <section className="product-section">
        <Container data={homeData.slice(0, 6)} />
      </section>

      <section className="big-poster">
        <div className="poster-content">
          <h1>Smart Shopping Starts Here</h1>
          <p>Quality products • Secure payments • Fast delivery</p>
        </div>
      </section>
    </>
  );
}
