import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useAuth } from "../context/AuthContext";
import "./Header.css";

const Header = () => {
  const { userEmail, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const totalItems = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  const handleSignOut = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="navbar">
      <div className="nav-left">
        <span className="brand">Hardware Store</span>
        {isAuthenticated && (
          <>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "nav-btn active" : "nav-btn"
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/catalog"
              className={({ isActive }) =>
                isActive ? "nav-btn active" : "nav-btn"
              }
            >
              Catalog
            </NavLink>
          </>
        )}
      </div>

      <div className="nav-right">
        {isAuthenticated ? (
          <>
            <NavLink
              to="/cart"
              className={({ isActive }) =>
                isActive ? "nav-btn nav-cart-btn active" : "nav-btn nav-cart-btn"
              }
            >
              Cart
              {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
            </NavLink>

            <div className="nav-auth-slot">
              <span className="nav-user-email" title={userEmail}>
                {userEmail}
              </span>
              <button
                type="button"
                className="nav-btn nav-signout-btn"
                onClick={handleSignOut}
              >
                Sign Out
              </button>
            </div>
          </>
        ) : (
          <div className="nav-auth-slot nav-auth-slot--guest">
            <NavLink
              to="/login"
              className={({ isActive }) =>
                isActive ? "nav-btn active" : "nav-btn"
              }
            >
              Sign In
            </NavLink>
            <NavLink
              to="/register"
              className={({ isActive }) =>
                isActive ? "nav-btn active" : "nav-btn"
              }
            >
              Sign Up
            </NavLink>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
