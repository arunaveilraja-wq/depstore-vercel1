import React, { useEffect, useState, useContext } from "react";
import "./MakeUp.css"; 
import { CartContext } from "./CartContext";
import { useNavigate } from "react-router-dom";
import Navbar1 from "./Navbar1";

const Masala = () => {
  const [makeUpProducts, setMakeUpProducts] = useState([]);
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
        
         const makeUpOnly = data.filter(
          (item) =>
            item.category?.toLowerCase() === "makeup" ||
            item.categoryName?.toLowerCase() === "makeup"
        );
         console.log("MakeUp Products:", makeUpOnly);
        setMakeUpProducts(makeUpOnly);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="status">Loading makeUp products...</p>;
  if (error) return <p className="status error">Error: {error}</p>;
const handleAddToCart = (product) => {
    addToCart(product); 
  };
  const handleBuyNow = (product) => {
    addToCart(product);
    navigate("/cart"); 
  };

  

  return (
    <div className="makeUp-container">
      <h2 className="makeUp-title">MakeUp Products</h2>

      <div className="makeUp-grid">
        {makeUpProducts.map((product) => (
          <div key={product.id} className="makeUp-card">
            <img
              src={`http://localhost:8080/uploads/${product.fileName}`}
              alt={product.name}
              className="makeUp-image"
              onError={(e) => (e.target.src = "/fallback.jpg")}
              
            />

            <div className="makeUp-details">
              <h3>{product.name}</h3>
              <p> ₹{product.price}</p>
               <div className="makeUp-buttons">
                <button onClick={() => handleAddToCart(product)}className="addcart">
                  Add to Cart
                </button>
                <button onClick={() => handleBuyNow(product)} className="buynow">Buy Now</button>
              </div>
            </div>
          </div>
        ))}

        {makeUpProducts.length === 0 && (
          <p className="status"> No makeUp products found</p>
        )}
      </div>
    </div>
  );
};

export default Masala;