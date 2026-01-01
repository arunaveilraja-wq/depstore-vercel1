import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./PaymentPage.css";

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { paymentMethod, total } = location.state || {};

  return (
    <div className="payment-container">
      <h2>💳 Payment Details</h2>

      <div className="payment-box">
        <p><b>Selected Method:</b> {paymentMethod}</p>
        <p><b>Total Amount:</b> ₹{total}</p>
      </div>

      {paymentMethod === "Online Payment" ? (
        <div className="online-form">
          <h3>Enter Card Details</h3>
          <input type="text" placeholder="Card Number" maxLength="16" />
          <input type="text" placeholder="Card Holder Name" />
          <input type="text" placeholder="Expiry Date (MM/YY)" />
          <input type="text" placeholder="CVV" maxLength="3" />
          <button className="pay-btn">Pay Now</button>
        </div>
      ) : (
        <div className="cod-box">
          <h3>Cash on Delivery Selected</h3>
          <p>Your order will be paid at the time of delivery.</p>
          <button
            className="confirm-btn"
            onClick={() => navigate("/order-confirmation", { state: { paymentMethod, total } })}
          >
            Confirm Order
          </button>
        </div>
      )}
    </div>
  );
};

export default PaymentPage;