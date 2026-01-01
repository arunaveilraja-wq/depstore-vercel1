import React, { useEffect, useState, useContext } from "react";
import "./HomeClean.css"; 
import { CartContext } from "./CartContext";
import { useNavigate } from "react-router-dom";
import Navbar1 from "./Navbar1";

const HomeClean = () => {
  const [homeCleanProducts, setHomeCleanProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8080/api/v1/products") 
      .then((res) => {
       if (!res.ok){
        throw new Error("Failed to fetch products");
       }
        return res.json();
      })
      .then((data) => {
        console.log("All Products:", data);
        
         const homecleanOnly = data.filter(
          (item) =>
            item.category?.toLowerCase() === "homeclean" ||
            item.categoryName?.toLowerCase() === "homeclean"
        );
         console.log("HomeClean Products:", homecleanOnly);
        setHomeCleanProducts(homecleanOnly);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="status">Loading homeclean products...</p>;
  if (error) return <p className="status error">Error: {error}</p>;
    const handleAddToCart = (product) => {
    addToCart(product); 
  };
    const handleBuyNow = (product) => {
    addToCart(product);
    navigate("/cart"); 
  };

  

  return (
    <div className="homeclean-container">
      <h2 className="homeclean-title">HomeClean Products</h2>

      <div className="homeclean-grid">
        {homeCleanProducts.map((product) => (
          <div key={product.id} className="homeclean-card">
            <img
              src={`http://localhost:8080/uploads/${product.fileName}`}
              alt={product.name}
              className="homeclean-image"
              onError={(e) => (e.target.src = "/fallback.jpg")}
              
            />

            <div className="homeclean-details">
              <h3>{product.name}</h3>
              <p> ₹{product.price}</p>
               <div className="homeclean-buttons">
                <button onClick={() => handleAddToCart(product)} className="addcart">
                  Add to Cart
                </button>
                <button onClick={() => handleBuyNow(product)} className="buynow">Buy Now</button>
              </div>
            </div>
          </div>
        ))}

        {homeCleanProducts.length === 0 && (
          <p className="status"> No homeclean products found</p>
        )}
      </div>
    </div>
  );
};

export default HomeClean;
