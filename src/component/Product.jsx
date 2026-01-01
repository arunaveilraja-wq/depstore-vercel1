import React, { useEffect, useState, useContext } from "react";
import "./Product.css";

import biscutsImg from "../assets/horbis.webp";
import masalaImg from "../assets/sambar.webp";
import electronicImg from "../assets/phone.webp";
import makeUpImg from "../assets/mset.webp";

import { CartContext } from "./CartContext";
import { useLocation, useNavigate } from "react-router-dom";


const categories = [
  { name: "masala", image:masalaImg},
  { name: "makeup", image: makeUpImg },
  { name: "electronic", image: electronicImg },
  { name: "biscuts", image: biscutsImg },
  
];

const Product = ({ category = "product" }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();
  const location = useLocation();

  const params = new URLSearchParams(location.search);
  const selectedCategory = params.get("category") || "all";

  // Fetch products from backend
  useEffect(() => {
   const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:8080/api/v1/products");

        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await res.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false); // always runs
      }
    };
    fetchProducts();
  }, []);

  if (loading) return <p className="status">Loading products...</p>;
  if (error) return <p className="status error">Error: {error}</p>;

  const filteredProducts= selectedCategory === "all" ? products : products.filter((p) => p.category === selectedCategory);

  const handleBuyNow = (product) => {
    addToCart(product);
    navigate("/cart");
  };
  
  return (
    <div className="product-container">
      {selectedCategory === "all" && (
       <div className="category-grid">
        {categories.map((cat) => (
          <div
            key={cat.name}
            className="category-card"
            onClick={() => navigate(`/product?category=${cat.name}`)}
          >
            <img src={cat.image} alt={cat.name} className="category-img" />
            <h3>{cat.name.toUpperCase()}</h3>
          </div>
        ))}
      </div>
      )}
      
      <div className="grid-box">
       
          {filteredProducts.slice(0,12).map((product) => (
            <div key={product.id} className="product-card">
              <img
                src={
                  product.url ||
                  (product.fileName
                    ? `http://localhost:8080/uploads/${product.fileName}`
                    : "/fallback.jpg")
                }
                alt={product.name}
              
                onClick={() => handleBuyNow(product)}
              />
              <div className="product-details">
                <h3>{product.name}</h3>
                <h4>₹{product.price}</h4>
                
              

              <button className="add-btn" onClick={() => addToCart(product)}>
                Add to Cart
              </button>
              </div>
            </div>
          ))}
        
      </div>
     
    </div>
  );
};

export default Product;


