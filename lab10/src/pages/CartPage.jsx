import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
} from "../redux/actions";
import PrimaryButton from "../components/PrimaryButton";
import "./CartPage.css";

const PACKAGE_LABELS = {
  Standard: "OEM Anti-static Bag",
  Soldered: "Pre-soldered Pin Headers",
  Industrial: "DIN-Rail Enclosure",
};

const CartPage = () => {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalAmount = items.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <main className="container-center cart-empty-container">
        <h2 className="cart-title">Shopping Cart</h2>
        <p className="cart-empty-text">Your cart is currently empty.</p>
        <PrimaryButton
          className="btn-primary"
          onClick={() => navigate("/catalog")}
        >
          Back to Catalog
        </PrimaryButton>
      </main>
    );
  }

  return (
    <main className="cart-main">
      <h2 className="cart-title">Shopping Cart</h2>

      <section className="cart-list">
        {items.map((item) => (
          <article key={item.cartKey} className="cart-item">
            <div
              className="cart-item-thumb"
              onClick={() => navigate(`/catalog/${item.id}`)}
              title="Open device details"
            >
              <span>{item.wireless}</span>
            </div>

            <div className="cart-item-info">
              <h3
                className="cart-item-title"
                onClick={() => navigate(`/catalog/${item.id}`)}
              >
                {item.title}
              </h3>
              <div className="cart-item-badges">
                <span className="card-badge">
                  {item.type} • {item.voltage}
                </span>
                <span className="card-badge">
                  {PACKAGE_LABELS[item.packageType] || item.packageType}
                </span>
              </div>
              <small className="cart-item-unit-price">
                Unit price: ${Number(item.price).toFixed(2)}
              </small>
            </div>

            <div className="cart-item-counter">
              <button
                type="button"
                className="cart-qty-btn"
                onClick={() => dispatch(decrementQuantity(item.cartKey))}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="cart-qty-value">{item.quantity}</span>
              <button
                type="button"
                className="cart-qty-btn"
                onClick={() => dispatch(incrementQuantity(item.cartKey))}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <div className="card-price cart-item-subtotal">
              ${(Number(item.price) * item.quantity).toFixed(2)}
            </div>

            <button
              type="button"
              className="cart-remove-btn"
              onClick={() => dispatch(removeFromCart(item.cartKey))}
              title="Remove item"
            >
              Remove
            </button>
          </article>
        ))}
      </section>

      <div className="cart-summary">
        <span className="cart-total-label">Total amount:</span>
        <span className="card-price cart-total-value">
          ${totalAmount.toFixed(2)}
        </span>
      </div>

      <div className="cart-footer-actions">
        <PrimaryButton
          className="btn-clear"
          onClick={() => navigate("/catalog")}
        >
          Back to Catalog
        </PrimaryButton>
        <PrimaryButton
          className="btn-primary"
          onClick={() => alert(`Total to pay: $${totalAmount.toFixed(2)}`)}
        >
          Continue
        </PrimaryButton>
      </div>
    </main>
  );
};

export default CartPage;