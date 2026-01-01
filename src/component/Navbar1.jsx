import React from "react";
import "./Navbar1.css";
import { useNavigate } from "react-router-dom";

const Navbar1 = () => {
  const navigate = useNavigate();
   
   

  return (
    <div className="navbar1">
      <ul className="nav-menu">
       <li onClick={() => navigate("/home")}>Home</li>

        <li className="dropdown">
          <button className="dropbtn">All Products ▼</button>
          <div className="dropdown-content">
            <p onClick={() => navigate("/product")}>AllProducts</p>
            <p onClick={() => navigate("/masala")}>Masala</p>
            <p onClick={() => navigate("/biscuts")}>Biscuits</p>
            <p onClick={() => navigate("/electronic")}>Electronic</p>
            <p onClick={() => navigate("/makeup")}>MakeUp</p>
             <p onClick={() => navigate("/homeclean")}>HomeClean</p>
          </div>
        </li>

        <li onClick={() => navigate("/cart")}>Cart</li>
        <li onClick={() => navigate("/purchaseHistory")}>History</li>
        
      </ul>
    </div>
  );
};

export default Navbar1;


