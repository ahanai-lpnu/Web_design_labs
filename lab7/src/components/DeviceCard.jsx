import React from "react";
import PrimaryButton from "./PrimaryButton";

const DeviceCard = ({ device }) => {
  return (
    <article className="card">
      <div className="card-img-placeholder">{device.wireless}</div>
      <div className="card-body">
        <span className="card-badge">{device.type} • {device.voltage}</span>
        <h4 className="card-title">{device.title}</h4>
        <div className="card-price">${Number(device.price).toFixed(2)}</div>
        <p className="card-text">{device.description}</p>
        <div className="card-actions" style={{ flexDirection: "column" }}>
          <PrimaryButton className="btn-edit">
            View More
          </PrimaryButton>
          <PrimaryButton className="btn-primary">
            Add to Cart
          </PrimaryButton>
        </div>
      </div>
    </article>
  );
};

export default DeviceCard;
