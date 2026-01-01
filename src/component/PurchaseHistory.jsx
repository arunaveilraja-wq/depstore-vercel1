import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./PurchaseHistory.css";

const PurchaseHistory = () => {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();


  useEffect(() => {
    fetch("http://localhost:8080/api/bills/all")
      .then((res) => res.json())
      .then(data => setOrders(data))
    .catch(console.error);
  }, []);
  const removeFromPurchaseHistory =async(id) => {
    try{
      const response =await  fetch(`http://localhost:8080/api/bills/${id}`,{
      method:"Delete",
    });
    if(response.ok){
      setOrders(prev => prev.filter(order =>order.id !== id));
    } else{
      console.error("Failed to delete order");
    }
    }catch(error){
      console.error(error);
    }
  };

  return (
    <div className="purchase-container">
      <h2 className="para-head">🧾 Purchase History</h2>

      {/* If no orders */}
      {orders.length === 0 ? (
        <p>No purchase history found.</p>
      ) : (
        // If orders found → display them
        orders.map((order) => (
          <div
            key={order.id}
            style={{
              boxShadow:"0 2px 5px rgba(0, 0, 0, 0.1)",
              // margin: "10px",
             paddingLeft:"40px",
             padding:"20px"

              
            }}
          >
            <p>
              <b>Customer:</b> {order.customerName}
            </p>
            <p>
              <b>Total:</b> ₹{order.totalAmount}
            </p>

            <h4>Items:</h4>
            <ul>
              { order.items ?.length > 0 ? (
                order.items.map(i => (
                  <li key={i.id}>
                    {i.productName} — ₹{i.price} × {i.quantity}
                  </li>
                ))
              ) : (
                <p>No items found.</p>
              )}
            </ul>
            <div>
              <button className="purchase-btn" onClick={()=>removeFromPurchaseHistory(order.id)}>Remove</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default PurchaseHistory;