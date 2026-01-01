
import React, { useState, useEffect, useRef } from "react";
import "./Navbar.css";
import { FaEllipsisV, FaSignOutAlt, FaRegUser } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  const handleLogout = () => {
    localStorage.removeItem("auth");
    localStorage.removeItem("username");
    window.location.href = "/";
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="navbar">
      {/* Left side logo */}
      <div className="nav-left">
        <p>DepStore</p>
        
      

      
      <div className="nav-search">
        <CiSearch className="search-icon" />

        <input 
          type="text"
          placeholder="Search Products..."
          className="search-input"
        />
      </div>
      </div>

      {/* Right profile & menu */}
      <div className="nav-right" ref={menuRef}>
        <div className="profile">
          <FaRegUser className="menu1" />
          <p className="pro-box" onClick={() => navigate("/")}>Login</p>
        </div>

        <FaEllipsisV
          className="menu-icon"
          onClick={toggleMenu}
          style={{ paddingRight: "70px" }}
        />

        {menuOpen && (
          <div className="dropdown-menu">
            <button onClick={handleLogout}>
              <FaSignOutAlt /> Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;