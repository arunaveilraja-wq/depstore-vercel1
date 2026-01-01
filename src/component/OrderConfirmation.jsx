import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const OrderConfirmation = () => {
  const { state: order } = useLocation(); 
  const navigate = useNavigate();

 
  if (!order) {
    return (
      <div style={{ padding: "20px" }}>
        <h3>⚠️ No order found</h3>
        <button onClick={() => navigate("/")}>Go Back</button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>✅ Order Confirmed!</h2>
      <p><b>Customer:</b> {order.customerName}</p>
      <p><b>Date:</b> {order.purchaseDate}</p>
      <p><b>Total:</b> ₹{order.totalAmount}</p>

      <h4>Items:</h4>
      <ul>
        {order.items.map((item, idx) => (
          <li key={idx}>
            {item.productName} — ₹{item.price} × {item.quantity}
          </li>
        ))}
      </ul>

      <button onClick={() => navigate("/purchase-history")}>
        🧾 View Purchase History
      </button>
    </div>
  );
};

export default OrderConfirmation;