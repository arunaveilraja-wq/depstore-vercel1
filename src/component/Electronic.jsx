import React, { useEffect, useState, useContext } from "react";
import "./Electronic.css"; 
import { CartContext } from "./CartContext";
import { useNavigate } from "react-router-dom";

const Electronic= () => {
  const [electronicProducts,setElectronicProducts] =useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8080/api/v1/products") 
      .then((res) => {
       if(!res.ok){
        throw new Error("Failed to fetch products");
       }
        return res.json();
      })
      .then((data) => {
        console.log("All Products:", data);
        
         const electronicOnly = data.filter(
          (item) =>
            item.category?.toLowerCase() === "electronic" ||
          item.categoryName?.toLowerCase() === "electronic"
        );
         console.log("Electronic Products:", electronicOnly);
        setElectronicProducts(electronicOnly);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="status">Loading electronic products...</p>;
  if (error) return <p className="status error">Error: {error}</p>;

  const handleAddToCart = (product) => {
    addToCart(product);
    
  };

   const handleBuyNow = (product) => {
    addToCart(product);
    navigate("/cart"); 
  };

  return (
    <div className="electronic-container">
      <h2 className="electronic-title">Electronic Products</h2>

      <div className="electronic-grid">
        {electronicProducts.map((product) => (
          <div key={product.id} className="electronic-card">
            <img
              src={`http://localhost:8080/uploads/${product.fileName}`}
              alt={product.name}
              className="electronic-image"
              onError={(e) => (e.target.src = "/fallback.jpg")}
              
            />

            <div className="electronic-details">
              <h3>{product.name}</h3>
              <p> ₹{product.price}</p>
                  <div className="electronic-buttons">
                <button onClick={() => handleAddToCart(product)} className="addcart">
                  Add to Cart
                </button>
                <button onClick={() => handleBuyNow(product)} className="buynow">Buy Now</button>
              </div>
            </div>
          </div>
        ))}

        {electronicProducts.length === 0 && (
          <p className="status"> No electronic products found</p>
        )}
      </div>
    </div>
  );
};

export default Electronic;