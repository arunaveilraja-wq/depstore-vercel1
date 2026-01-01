import React, { useEffect, useState, useContext } from "react";
import "./Biscuts.css"; // separate CSS file
import { CartContext } from "./CartContext";
import { useNavigate } from "react-router-dom";

const Biscuts = () => {
  const [biscutsProducts, setBiscutsProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8080/api/v1/products")
      .then((res) => {
        console.log("API status:", res.status,res.statusText);
        if (!res.ok) throw new Error("Failed to fetch biscuts products");
        return res.json();
      })
      .then((data) => {
        console.log("All Products:", data);
        
         const biscutsOnly = data.filter(
          (item) =>
            item.category?.toLowerCase() === "biscuts" ||
            item.categoryName?.toLowerCase() === "biscuts"
        );
         console.log("Biscuts Products:", biscutsOnly);
        setBiscutsProducts(biscutsOnly);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="status">Loading biscuts products...</p>;
  if (error) return <p className="status error">Error: {error}</p>;

  const handleAddToCart = (product) => {
    addToCart(product);
    
  };

   const handleBuyNow = (product) => {
    addToCart(product);
    navigate("/cart"); 
  };


  return (
    <div className="biscuts-container">
      <h2 className="biscuts-title">Biscuts Products</h2>

      <div className="biscuts-grid">
        {biscutsProducts.map((product) => (
          <div key={product.id} className="biscuts-card">
            <img
              src={`http://localhost:8080/uploads/${product.fileName}`}
              alt={product.name}
              className="biscuts-image"
              onError={(e) => (e.target.src = "/fallback.jpg")}
              
            />

            <div className="biscuts-details">
              <h3>{product.name}</h3>
              <p> ₹{product.price}</p>
              <div className="biscuts-buttons">
                <button onClick={() => handleAddToCart(product)} className="addcart">
                  Add to Cart
                </button>
                <button onClick={() => handleBuyNow(product)} className="buynow">Buy Now</button>
              </div>
            </div>
          </div>
        ))}

        {biscutsProducts.length === 0 && (
          <p className="status"> No biscuts products found</p>
        )}
      </div>
    </div>
  );
};

export default Biscuts;