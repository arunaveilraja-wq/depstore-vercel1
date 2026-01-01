import React, { useEffect, useState } from "react";
import "./Home.css";
import p1 from "../assets/mobileA.webp";
import p2 from "../assets/panner.webp";
import p3 from "../assets/deppanner.webp";
import p4 from "../assets/depB.jpg";
import biscutsImg from "../assets/horbis.webp";
import masalaImg from "../assets/sambar.webp";
import electronicImg from "../assets/phone.webp";
import makeUpImg from "../assets/mset.webp";
import homeCleanImg from "../assets/tide.webp";

import About from "./About";
import { useNavigate } from "react-router-dom";

const images = [p1, p2, p3, p4];

const Home = () => {
  const [start, setStart] = useState(false);
  const navigate = useNavigate();
  const categories = [
    { name: "masala", image: masalaImg },
    { name: "biscuts", image: biscutsImg },
    { name: "electronic", image: electronicImg },
    { name: "makeUp", image: makeUpImg},
     { name: "homeClean", image: homeCleanImg},
  ];

  useEffect(() => {
    setStart(true);
  }, []);

  const loopedImages = [...images, ...images];

  return (
    <div className="home-container">
      {/* ⭐ 1. Slider Section */}
      <div className="slider-container">
        <div
          className="slider"
          style={{ animationPlayState: start ? "running" : "paused" }}
        >
          {loopedImages.map((img, i) => (
            <div
              key={i}
              className="slide"
              style={{ backgroundImage: `url(${img})` }}
            />
          ))}
        </div>
      </div>

      {/* ⭐ 2. Category Section */}
      <h2 className="category-title">Shop by Category</h2>

      <div className="category-grid">
        {categories.map((cat) => (
         
          <div
            key={cat.name}
            className="category-card"
            onClick={() => navigate(`/${cat.name}`)} 
          >
            <img src={cat.image} alt={cat.name} className="category-img" />
            <h3>{cat.name.toUpperCase()}</h3>
          </div>
        ))}
      </div>

      {/* ⭐ 3. About Section */}
      <About />
    </div>
  );
};

export default Home;
