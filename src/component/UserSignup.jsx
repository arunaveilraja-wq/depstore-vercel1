import React, { useState } from "react";
import Back from "../assets/back.jpg";
import "./UserSignup.css";
import { FaRegUser } from "react-icons/fa";
import { CiMail } from "react-icons/ci";
import { CiMobile3 } from "react-icons/ci";
import { FaAddressCard } from "react-icons/fa";

const UserSignup = () => {
  // form data state
  const [user, setUser] = useState({
    username: "",
    email: "",
    mobile: "",
    address: "",
  });

  // handle input change
  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  // handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // Save user data in localStorage
    localStorage.setItem("user", JSON.stringify(user));

    alert("✅ User information saved successfully!");

    // Optional: redirect to product page
    window.location.href = "/";
  };

  return (
    <div className="login-background">
      <div className="login-left">
        <h1 className="company-name">DepStore</h1>
        <p className="company-tagline">Your one-stop shop for everything!</p>
      </div>
      <div className="login-right">
        <form
          onSubmit={handleSubmit}
          style={{
            background: "transperant",
            padding: "30px",
            borderRadius: "10px",
            width: "350px",
          }}
        >
          <h2 style={{ color: "white" ,paddingLeft:"100px"}}>Sign In</h2>

          <div className="use">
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
              name="username"
              value={user.username}
              onChange={handleChange}
              required
              placeholder="Name"
              style={{
                width: "100%",
                marginTop: "5px",
                padding: "8px 8px 8px 35px",
                borderRadius: "5px",
                border: "1px solid white",
                boxSizing: "border-box",
              }}
            />
          </div>
          <div className="use">
            <CiMail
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
              type="email"
              name="email"
              value={user.email}
              onChange={handleChange}
              required
              placeholder="Email"
              style={{
                width: "100%",
                marginTop: "5px",
                padding: "8px 8px 8px 35px",
                borderRadius: "5px",
                border: "1px solid white",
                boxSizing: "border-box",
              }}
            />
          </div>
          <div className="use">
            <CiMobile3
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
              name="mobile"
              value={user.mobile}
              onChange={handleChange}
              required
              placeholder="Mobile"
              style={{
                width: "100%",
                marginTop: "5px",
                padding: "8px 8px 8px 35px",
                borderRadius: "5px",
                border: "1px solid white",
                boxSizing: "border-box",
              }}
            />
          </div>
          <div className="use">
            <FaAddressCard style={{
                position: "absolute",
                top: "20%",
                left: "10px",
                transform: "translateY(-50%)",
                padding:"4px",
                color: "#888",
                fontSize: "18px",
              }}/>
            <textarea
              name="address"
              value={user.address}
              onChange={handleChange}
              required
              placeholder="Address"
              style={{
                width: "87%",
                marginBottom: "20px",
                // padding: "8px",
                paddingLeft:"40px",
                borderRadius: "5px",
                border: "2px solid white",
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#b6ace1ff",
              color: "white",
              border: "none",
              borderRadius: "5px",
            }}
          >
            Save
          </button>
        </form>
      </div>
    </div>
  );
};

export default UserSignup;
