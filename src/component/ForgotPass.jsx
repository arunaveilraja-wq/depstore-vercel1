import React, { useState } from "react";
import forgotback from "../assets/forgot.webp";
import  "./Forgot.css";

const ForgetPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:8080/api/users/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setMessage("Password reset link sent to your email.");
      } else {
        setMessage("Failed to send reset link. Please check your email.");
      }
    } catch (err) {
      setMessage("Error sending reset link.");
    }
  };
  const handleReject =() => {
    setEmail("");
    setMessage("");
  }

  return (
    <div className="forgot-container">
      <div className="login-left">
        <h1 className="company-name">DepStore</h1>
        <p className="company-tagline">Your one-stop shop for everything!</p>
      </div>
      <div className="clock-con">
    <div className="clock">
      <h2 style={{paddingLeft:"35px"}}>Forgot Password</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter your registered email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            padding: "10px",
            width: "250px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            marginBottom: "10px",
          }}
        />
        <br />
        <br />
      <div className="lbut">
        <button
          type="submit"
          style={{
            padding: "10px 20px",
            backgroundColor: "#a8a1e6ff",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Send Reset Link
        </button>
        
        <button type="button" onClick={handleReject} style={{padding:"10px 20px",
          backgroundColor:"#8236f4ff",color:"white",border:"none",borderRadius:"5px",
        }}>
          Reject
        </button>
        </div>
      </form>
       <p style={{ color: "blue", marginTop: "10px" }}>{message}</p>
        </div>
        </div>
    </div>
  
  );
};

export default ForgetPassword;