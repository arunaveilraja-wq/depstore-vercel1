

import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CartContext } from "./CartContext";
import "./Categories.css";

const Categories = () => {
  const { categoryName } = useParams(); // "masala", "biscuts", "electronic"
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch("http://localhost:8080/api/v1/products")
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP error ${res.status}`);
        const data = await res.json();
        return data;
      })
      .then((data) => {
        // normalize categories
        const filtered = data.filter(
          (item) =>
            item.category?.toLowerCase() === categoryName.toLowerCase() ||
            item.categoryName?.toLowerCase() === categoryName.toLowerCase()
        );
        setProducts(filtered);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Categories fetch error:", err);
        setError(err.message || "Failed to fetch products");
        setLoading(false);
      });
  }, [categoryName]);

  const handleBuyNow = (product) => {
    if (!product) return;
    addToCart(product);
    navigate("/cart");
  };

  if (loading) return <p>Loading {categoryName} products...</p>;
  if (error) return <p className="error">Error: {error}</p>;
  if (!products.length)
    return <p>No products found in {categoryName}</p>;

  return (
    <div className="categories-container">
      <h2>
        {categoryName.charAt(0).toUpperCase() + categoryName.slice(1)} Products
      </h2>

      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img
              src={product.url || `http://localhost:8080/uploads/${product.fileName}`}
              alt={product.name}
              className="product-image"
              onError={(e) => (e.target.src = "/fallback.jpg")}
            />
            <div className="product-details">
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>
              <button onClick={() => handleBuyNow(product)}>Buy Now</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;