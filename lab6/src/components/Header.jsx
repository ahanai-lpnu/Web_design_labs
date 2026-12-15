import React from "react";

const Header = () => {
  return (
    <header className="navbar">
      <div className="nav-left">
        <span className="brand">Hardware Store</span>
        <button type="button" className="nav-btn active">
          Home
        </button>
        <button type="button" className="nav-btn">
          Catalog
        </button>
      </div>
    </header>
  );
};

export default Header;
