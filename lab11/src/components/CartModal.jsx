import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { closeCartModal } from "../redux/actions";
import PrimaryButton from "./PrimaryButton";
import "./CartModal.css";

const PACKAGE_LABELS = {
  Standard: "OEM Anti-static Bag",
  Soldered: "Pre-soldered Pin Headers",
  Industrial: "DIN-Rail Enclosure",
};

const CartModal = () => {
  const modalItem = useSelector((state) => state.cart.modalItem);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (!modalItem) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") dispatch(closeCartModal());
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalItem, dispatch]);

  if (!modalItem) return null;

  const handleGoToCart = () => {
    navigate("/cart");
    dispatch(closeCartModal());
  };

  return (
    <div
      className="cart-modal-overlay"
      onClick={() => dispatch(closeCartModal())}
      role="dialog"
      aria-modal="true"
    >
      <div className="cart-modal-box" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="cart-modal-close"
          onClick={() => dispatch(closeCartModal())}
          aria-label="Close modal"
        >
          &times;
        </button>

        <div className="cart-modal-icon">✓</div>
        <h3 className="cart-modal-title">Added to Cart</h3>

        <div className="cart-modal-details">
          <p className="cart-modal-item-name">{modalItem.title}</p>
          <p className="cart-modal-item-meta">
            {PACKAGE_LABELS[modalItem.packageType] || modalItem.packageType} • {modalItem.quantity} pcs
          </p>
          <p className="card-price cart-modal-price">
            ${(Number(modalItem.price) * modalItem.quantity).toFixed(2)}
          </p>
        </div>

        <div className="cart-modal-actions">
          <PrimaryButton
            className="btn-clear"
            onClick={() => dispatch(closeCartModal())}
          >
            Continue Shopping
          </PrimaryButton>
          <PrimaryButton className="btn-primary" onClick={handleGoToCart}>
            Go to Cart
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
};

export default CartModal;