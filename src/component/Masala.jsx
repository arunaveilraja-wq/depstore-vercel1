import React, { useEffect, useState, useContext } from "react";
import "./Masala.css"; 
import { CartContext } from "./CartContext";
import { useNavigate } from "react-router-dom";
import Navbar1 from "./Navbar1";

const Masala = () => {
  const [masalaProducts, setMasalaProducts] = useState([]);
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
        
         const masalaOnly = data.filter(
          (item) =>
            item.category?.toLowerCase() === "masala" ||
            item.categoryName?.toLowerCase() === "masala"
        );
         console.log("Masala Products:", masalaOnly);
        setMasalaProducts(masalaOnly);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="status">Loading masala products...</p>;
  if (error) return <p className="status error">Error: {error}</p>;
const handleAddToCart = (product) => {
    addToCart(product); 
  };
  const handleBuyNow = (product) => {
    addToCart(product);
    navigate("/cart"); 
  };

  

  return (
    <div className="masala-container">
      <h2 className="masala-title">Masala Products</h2>

      <div className="masala-grid">
        {masalaProducts.map((product) => (
          <div key={product.id} className="masala-card">
            <img
              src={`http://localhost:8080/uploads/${product.fileName}`}
              alt={product.name}
              className="masala-image"
              onError={(e) => (e.target.src = "/fallback.jpg")}
              
            />

            <div className="masala-details">
              <h3>{product.name}</h3>
              <p> ₹{product.price}</p>
               <div className="masala-buttons">
                <button onClick={() => handleAddToCart(product)} className="addcart">
                  Add to Cart
                </button>
                <button onClick={() => handleBuyNow(product)} className="buynow">Buy Now</button>
              </div>
            </div>
          </div>
        ))}

        {masalaProducts.length === 0 && (
          <p className="status"> No masala products found</p>
        )}
      </div>
    </div>
  );
};

export default Masala;