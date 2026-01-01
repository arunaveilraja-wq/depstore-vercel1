import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-container">
      <div className="about-header">
        <h1>About Our Departmental Store</h1>
        <p>Bringing quality and affordability together since 2020</p>
      </div>
      <div className="shop-btn">
        <div className="para-head">
        <p  className="paragraph">Welcome to DepStore</p>
        <p className="paragraph1">
          Since 2016,  DepStore has been more than just a grocery shop
          - we're part of the Madurai community. What started as a small family
          business has grown into a trusted destination for both households and
          local businesses. We believe in personal relationships, quality
          products, and authentic service. Every customer is treated like
          family, whether you're buying vegetables for dinner or bulk supplies
          for your restaurant. Our commitment remains the same: fresh products,
          fair prices, and the personal touch that makes all the difference in
          your shopping experience.
        </p></div>
        <div className="para-image">
              
        </div>
      </div>


      <div className="about-content">
        {/* <img
          src="../assets/grocery.webp"
          alt="Departmental Store"
          className="about-image"
        /> */}

        <div className="about-text">
          <h2>DepStore 🛒</h2>
          <p>
            We are your one-stop destination for all household and grocery
            needs. From fresh <strong>masalas</strong> and <strong>biscuits</strong> 
            to modern <strong>electronics</strong>, we ensure every product is
            handpicked for quality and value.
          </p>

          <p>
            Our mission is simple — <em>to make your shopping convenient,
            affordable, and enjoyable.</em> Whether you're buying in-store or
            online, we promise fast service and trusted quality.
          </p>

          <ul>
            <li>✔️ 100% Quality Guaranteed</li>
            <li>✔️ Free Home Delivery on Orders Above ₹499</li>
            <li>✔️ Fresh Stock Updated Daily</li>
          </ul>
        </div>
      </div>
      
      <div className="about-footer">
        <h3>Visit Us Today!</h3>
        <p>123, Main Street, Your City, India</p>
        <p>📞 +91 98765 43210 | ✉️ support@krishstore.com</p>
      </div>
    </div>
  );
};

export default About;