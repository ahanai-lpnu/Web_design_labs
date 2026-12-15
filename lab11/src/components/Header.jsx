import React from "react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import "./Header.css";

const Header = () => {
  const totalItems = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  return (
    <header className="navbar">
      <div className="nav-left">
        <span className="brand">Hardware Store</span>
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "nav-btn active" : "nav-btn")}
        >
          Home
        </NavLink>
        <NavLink
          to="/catalog"
          className={({ isActive }) => (isActive ? "nav-btn active" : "nav-btn")}
        >
          Catalog
        </NavLink>
      </div>

      <div className="nav-right">
        <NavLink
          to="/cart"
          className={({ isActive }) =>
            isActive ? "nav-btn nav-cart-btn active" : "nav-btn nav-cart-btn"
          }
        >
          Cart
          {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
        </NavLink>

        {}
        <div className="nav-auth-slot">
          <button type="button" className="nav-btn nav-auth-placeholder" disabled title="Coming soon">
            Sign In
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;