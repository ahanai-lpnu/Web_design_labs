import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { fetchDeviceById } from "../api/deviceApi";
import { addToCart } from "../redux/actions";
import PrimaryButton from "../components/PrimaryButton";
import Select from "../components/Select";
import Loader from "../components/Loader";
import ErrorBanner from "../components/ErrorBanner";
import "./ItemPage.css";

const ItemPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [device, setDevice] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [packageType, setPackageType] = useState("Standard");
  const [retryCount, setRetryCount] = useState(0);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    const loadDevice = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchDeviceById(id);
        setDevice(data);
      } catch (err) {
        console.error("Failed to fetch device:", err);
        setDevice(null);
        if (!err.response || err.response.status >= 500) {
          setError("Server is unavailable. Unable to load device details.");
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadDevice();
  }, [id, retryCount]);

  const handleAddToCart = () => {
    dispatch(addToCart(device, quantity, packageType));
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1500);
  };

  if (isLoading) {
    return (
      <div className="container-center item-loading-container">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-center item-error-container">
        <ErrorBanner
          message={error}
          onRetry={() => setRetryCount((prev) => prev + 1)}
          onClose={() => setError(null)}
          className="item-error-banner"
        />
        <PrimaryButton onClick={() => navigate("/catalog")}>
          Back to Catalog
        </PrimaryButton>
      </div>
    );
  }

  if (!device) {
    return (
      <div className="container-center item-not-found-container">
        <h2 className="item-not-found-title">Device not found</h2>
        <PrimaryButton onClick={() => navigate("/")}>Back to Home</PrimaryButton>
      </div>
    );
  }

  return (
    <main className="container-center item-main-container">
      <div className="item-detail-box">
        <button
          onClick={() => navigate(-1)}
          className="btn-back item-back-btn"
          title="Go back"
        >
          <svg id="metro-back-arrow" className="back-arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><path d="M111.81,2.8c5.23,1.56,10.68,2.05,15.98,3.5,31.33,8.6,57.84,35.11,66.44,66.5,1.45,5.31,1.95,10.76,3.5,16-.43,6.48.59,13.62,0,20-7.22,78.37-104.89,114.4-162.37,60.03C-23.76,112.9,11.4,10.23,91.83,2.8h19.98ZM92.63,17.09C39.49,22.29,6.06,78.5,24.87,128.32c22.45,59.46,103.35,71.65,141.87,20.96,44.01-57.92-2.09-139.23-74.12-132.19Z"/><polygon points="109.82 56.8 80.84 87.8 151.78 87.8 151.78 110.8 80.84 110.8 109.82 140.8 89.34 140.8 47.95 99.16 89.34 56.8 109.82 56.8"/></svg>
        </button>

        <div className="item-detail-grid">
          <div className="item-img-large">
            <span>{device.title}</span>
            <small className="item-interface-label">Interface: {device.wireless}</small>
          </div>

          <div className="item-info">
            <div className="item-badges">
              <span className="card-badge">{device.type}</span>
              <span className="card-badge">{device.voltage}</span>
              <span className="card-badge">{device.wireless}</span>
            </div>

            <h2 className="item-title">{device.title}</h2>
            <p className="item-description">{device.description}</p>

            <div className="item-controls">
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

            <div className="card-price item-total-price">
              Total Price: ${(device.price * quantity).toFixed(2)}
            </div>

            <div className="item-actions">
              <PrimaryButton className="btn-clear" onClick={() => navigate("/catalog")}>
                Catalog
              </PrimaryButton>
              <PrimaryButton className="btn-primary" onClick={handleAddToCart}>
                {addedFeedback ? "Added to Cart ✓" : "Add to Cart"}
              </PrimaryButton>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ItemPage;