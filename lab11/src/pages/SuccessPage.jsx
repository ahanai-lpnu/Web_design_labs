import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import PrimaryButton from "../components/PrimaryButton";
import "./SuccessPage.css";

const SuccessPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const order = location.state?.order;

  return (
    <main className="container-center success-main">
      <div className="success-box">
        <div className="success-icon">✓</div>
        <h2 className="success-title">Success!</h2>
        <p className="success-subtitle">
          Your order was sent to processing! Check your email box for further information.
        </p>

        {order && (
          <div className="success-details">
            <p>
              <strong>Order ID:</strong> {order.orderId}
            </p>
            <p>
              <strong>Recipient:</strong> {order.customer.firstName}{" "}
              {order.customer.lastName}
            </p>
            <p>
              <strong>Email:</strong> {order.customer.email}
            </p>
            <p>
              <strong>Delivery:</strong> {order.customer.address},{" "}
              {order.customer.postalCode}
            </p>
            <p className="card-price success-total">
              Total Paid: ${Number(order.totalAmount).toFixed(2)}
            </p>
          </div>
        )}

        <PrimaryButton
          className="btn-primary"
          onClick={() => navigate("/catalog")}
        >
          Go Back to Catalog
        </PrimaryButton>
      </div>
    </main>
  );
};

export default SuccessPage;