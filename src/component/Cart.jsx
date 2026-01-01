import React, { useContext, useState } from "react";
import { CartContext } from "./CartContext";
import { useNavigate, useLocation } from "react-router-dom";
import "./Cart.css";


const Cart = () => {
  const navigate = useNavigate();
  const location =useLocation();
  const [showPaymentPopup, setShowPaymentPopup] = useState(false);
const [paymentMethod, setPaymentMethod] = useState("");
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    removeFromCart,
  } = useContext(CartContext);

  const [orderDetails, setOrderDetails] = useState(null);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

   const handlePaymentSelection = (method) => {
    setPaymentMethod(method);
    setShowPaymentPopup(false);
    // handleCheckout(method);
    navigate("/payment", {
  state: {
    paymentMethod: method,
    total: total,
  },
});
  };

  const handleCheckout = async (method) => {
    try {
      const response = await fetch("http://localhost:8080/api/bills/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: localStorage.getItem("username") || "Guest",
          totalAmount: total,
          paymentMethod: method,
          items: cart.map((item) => ({
            productName: item.name,
            price: item.price,
            quantity: item.quantity,
          })),
        }),
      });

      if (!response.ok) {
       const err =await response.text();
       alert("Order Failed:" + err);
       return;
       
      } 
      const data =await response.json();
      setOrderDetails(data);
      clearCart();
      navigate("/order-confirmation",{ state: data});
    } catch (error) {
      console.error("Checkout Error:", error);
      alert("⚠️ Something went wrong!");
    }
  };

  return (
    <div className="cart-container">
  
      
      <h2>🛒 My Cart</h2>
      {cart.length === 0 ? (
        <p>No items in your cart.</p>
      ) : (
        
        <div className="cart-content">
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="pic">
                  <img
                    src={`http://localhost:8080/uploads/${item.fileName}`}
                    alt={item.name}
                    onError={(e) => (e.target.src = "/fallback.jpg")}
                  />
                  <div className="quantity-box">
                    <button
                      className=" quantity-btn"
                      onClick={() => decreaseQuantity(item.id)}
                    >
                      {" "}
                      -{" "}
                    </button>
                    <span className="quantity-value">{item.quantity}</span>
                    <button onClick={() => increaseQuantity(item.id)}>
                      {" "}
                      +{" "}
                    </button>
                  </div>
                  
                </div>
                <div style={{ flex: 1 }} className="cart-history">
                  <h3>{item.name}</h3>
                  <p>Category:{item.category}</p>
                  <p style={{ gap: "10px" }}>₹{item.price}</p>

                  <div
                    className="butrem"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="but1"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                
              </div>
            ))}
          </div>
         
          
          <div className="summary-wrapper">
            <div className="cart-summary">
              <h2>Order summary</h2>
              <div className="summary-item">
              <p>Total Items:{cart.length}</p> </div>

              <div className="total-amount">

              Total Amount: ₹{total.toFixed(2)}</div>
              
              <button onClick={clearCart} className="clear-btn">Clear Cart</button>
              
             <button 
             onClick={() => setShowPaymentPopup(true)}
             disabled={cart.length === 0}
             className="checkout-btn">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      )}
      
        
          

      {showPaymentPopup && (
        <div className="payment-popup-overlay">
          <div className="payment-popup">
            <h3>Select Payment Method</h3>
            <button className="payment-btn"
             onClick={() => handlePaymentSelection("cash on Delivery")}> Cash on Delivery</button>
             <button className="payment-btn"
             onClick={()=> handlePaymentSelection("Online Payment")}>
              Online Payment
             </button>
              <button
              className="close-popup"
              onClick={() => setShowPaymentPopup(false)}
            >
              Cancel
            </button>
            </div>
          </div>
      )}
    </div>
    
  );
};

export default Cart;

