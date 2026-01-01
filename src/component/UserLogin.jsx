import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./UserLogin.css";
import { FaRegUser } from "react-icons/fa";
import { RiLockPasswordLine } from "react-icons/ri";
import { FaUsers } from "react-icons/fa";
import { Link } from "react-router-dom";

const UserLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  // Function to handle login submission
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      // Call your Spring Boot login endpoint
      const response = await fetch("http://localhost:8080/api/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });
      if (!response.ok) {
        throw new Error("invalid username or password");
      }
      const data = await response.json();

      if (data.token) {
        localStorage.setItem("auth", data.token);
        localStorage.setItem("username", username);
        navigate("/home");
      } else {
        alert("login failed");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Login failed! please check your credentials.");
    }
  };
  const handleSignupRedirect = () => {
    navigate("/signup");
  };

  return (
    <div className="login-background">
      <div className="login-left">
        <h1 className="company-name">DepStore</h1>
        <p className="company-tagline">Your one-stop shop for everything!</p>
      </div>
      <div className="login-right">
        <div className="login-container">
          <div className="logg">
          
              <FaUsers fontSize={"50px"}/> 
         
            <p style={{margin:0}}>Login</p>
          </div>
          
          <form onSubmit={handleLogin}>
            <div style={{ position: "relative", marginBottom: "15px" }}>
              <FaRegUser
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "10px",
                  transform: "translateY(-50%)",
                  color: "#888",
                  fontSize: "18px",
                }}
                
              />

              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                placeholder="Username"
                style={{
                  width: "100%",
                  padding: "8px 8px 8px 35px",
                  border: "1px solid white",
                  borderRadius: "5px",
                  marginTop: "5px",
                  boxSizing: "border-box",
                }}
              />
            </div>

            <div style={{ marginBottom: "15px", position: "relative" }}>
              <RiLockPasswordLine
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "10px",
                  transform: "translateY(-50%)",
                  color: "#888",
                  fontSize: "18px",
                }}
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="password"
                style={{
                  width: "100%",
                  padding: "8px 8px 8px 35px",
                  border: "1px solid white",
                  marginTop: "5px",
                  boxSizing: "border-box",
                  borderRadius: "5px",
                }}
              />
            </div>

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "10px",
                backgroundColor: "#b6ace1ff",
                color: "#fff",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Login
            </button>
          </form>

          {/* {message && (
        <p style={{ textAlign: "center", marginTop: "15px", color: "#333" }}>
          {message}
        </p>
      )} */}
          <div className="forget">
            <p style={{ marginTop: "20px" }}>
              <span
                onClick={handleSignupRedirect}
                style={{
                  color: "white",
                  cursor: "pointer",
                }}
              >
                Sign Up
              </span>{" "}
            </p>
            <p style={{ marginTop: "20px" }}>
              <span
                onClick={() => navigate("/forgot-password")}
                style={{
                  color: "white",
                  cursor: "pointer",
                }}
              >
                Forgot Password?
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;
