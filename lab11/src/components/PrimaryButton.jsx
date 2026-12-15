import React from "react";

const PrimaryButton = ({ children, onClick, className = "btn-primary", type = "button" }) => {
  return (
    <button type={type} className={`btn ${className}`} onClick={onClick}>
      {children}
    </button>
  );
};

export default PrimaryButton;