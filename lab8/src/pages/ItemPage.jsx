import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDevices } from "../context/DeviceContext";
import PrimaryButton from "../components/PrimaryButton";
import Select from "../components/Select";

const ItemPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { devices } = useDevices();
  const [quantity, setQuantity] = useState(1);
  const [packageType, setPackageType] = useState("Standard");

  const device = devices.find((d) => d.id === Number(id));

  if (!device) {
    return (
      <div className="container-center" style={{ flexDirection: "column", alignItems: "center", marginBottom: "50vh" }}>
        <h2 style={{ margin: "10px", color: "#dedede" }}>Device not found</h2>
        <PrimaryButton onClick={() => navigate("/")}>Back to Home</PrimaryButton>
      </div>
    );
  }

  return (
    <main className="container-center" style={{ flexDirection: "column", alignItems: "center", marginBottom: "15vh" }}>
      
      <div className="item-detail-box" style={{ position: "relative" }}>
        
        <button 
          onClick={() => navigate(-1)}
          className="btn-back"
          style={{
            position: "absolute",
            top: "10px",
            left: "-100px",
            background: "transparent",
            border: "0px solid #444",
            color: "#bd2e2e",
            borderRadius: "50%",
            width: "48px",
            height: "48px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            fontSize: "16px",
            zIndex: 10
          }}
          title="Go back"
        >
          <svg id="metro-back-arrow" className="back-arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><path d="M111.81,2.8c5.23,1.56,10.68,2.05,15.98,3.5,31.33,8.6,57.84,35.11,66.44,66.5,1.45,5.31,1.95,10.76,3.5,16-.43,6.48.59,13.62,0,20-7.22,78.37-104.89,114.4-162.37,60.03C-23.76,112.9,11.4,10.23,91.83,2.8h19.98ZM92.63,17.09C39.49,22.29,6.06,78.5,24.87,128.32c22.45,59.46,103.35,71.65,141.87,20.96,44.01-57.92-2.09-139.23-74.12-132.19Z"/><polygon points="109.82 56.8 80.84 87.8 151.78 87.8 151.78 110.8 80.84 110.8 109.82 140.8 89.34 140.8 47.95 99.16 89.34 56.8 109.82 56.8"/></svg>
        </button>

        <div className="item-detail-grid">
          <div className="item-img-large" style={{ display: "flex", flexDirection: "column", marginBottom: "10px"}}>
            <span>{device.title}</span>
            <small style={{ color: "#aaa", marginTop: "8px" }}>Interface: {device.wireless}</small>
          </div>

          <div className="item-info">
            <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
              <span className="card-badge">{device.type}</span>
              <span className="card-badge">{device.voltage}</span>
              <span className="card-badge">{device.wireless}</span>
            </div>

            <h2 style={{ fontSize: "28px", fontWeight: 400, marginBottom: "12px" }}>{device.title}</h2>
            <p style={{ color: "#e0e0e0", lineHeight: "1.6", marginBottom: "20px" }}>
              {device.description}
            </p>

            <div className="item-controls" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "20px" }}>
              <div className="control-group">
                <label>Quantity:</label>
                <input
                  type="number"
                  min="1"
                  max="99"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                  className="form-control-select"
                />
              </div>

              <Select
                label="Package option:"
                value={packageType}
                onChange={setPackageType}
                options={[
                  { value: "Standard", label: "OEM Anti-static Bag" },
                  { value: "Soldered", label: "Pre-soldered Pin Headers" },
                  { value: "Industrial", label: "DIN-Rail Enclosure" }
                ]}
              />
            </div>

            <div className="card-price" style={{ fontSize: "24px", marginBottom: "24px" }}>
              Total Price: ${(device.price * quantity).toFixed(2)}
            </div>

            <div style={{ display: "flex", gap: "12px" }}>
              <PrimaryButton className="btn-clear" onClick={() => navigate("/catalog")}>
                Catalog
              </PrimaryButton>
              <PrimaryButton className="btn-primary" onClick={() => alert(`Added ${quantity}x ${device.title} (${packageType}) to cart!`)}>
                Add to Cart
              </PrimaryButton>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ItemPage;