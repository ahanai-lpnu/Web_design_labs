import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header className="navbar">
      <div className="nav-left">
        <span className="brand">Hardware Store</span>
        <NavLink to="/" className={({ isActive }) => isActive ? "nav-btn active" : "nav-btn"}>
          Home
        </NavLink>
        <NavLink to="/catalog" className={({ isActive }) => isActive ? "nav-btn active" : "nav-btn"}>
          Catalog
        </NavLink>
      </div>
    </header>
  );
};

export default Header;