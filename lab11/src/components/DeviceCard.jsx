import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/actions";
import PrimaryButton from "./PrimaryButton";
import "./DeviceCard.css";

const DeviceCard = ({ device }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleQuickAdd = () => {
    dispatch(addToCart(device, 1, "Standard"));
  };

  return (
    <article className="card">
      <div className="card-img-placeholder">{device.wireless}</div>
      <div className="card-body">
        <span className="card-badge">{device.type} • {device.voltage}</span>
        <h4 className="card-title">{device.title}</h4>
        <div className="card-price">${Number(device.price).toFixed(2)}</div>
        <p className="card-text">{device.description}</p>
        <div className="card-actions device-card-actions">
          <PrimaryButton
            className="btn-edit"
            onClick={() => navigate(`/catalog/${device.id}`)}
          >
            View More
          </PrimaryButton>
          <PrimaryButton
            className="btn-primary"
            onClick={handleQuickAdd}
          >
            Add to Cart
          </PrimaryButton>
        </div>
      </div>
    </article>
  );
};

export default DeviceCard;