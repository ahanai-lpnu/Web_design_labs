import React, { useState, useEffect, useCallback } from "react";
import { fetchDevicesPage } from "../api/deviceApi";
import DeviceCard from "../components/DeviceCard";
import PrimaryButton from "../components/PrimaryButton";
import Loader from "../components/Loader";
import ErrorBanner from "../components/ErrorBanner";
import "./HomePage.css";

const PAGE_SIZE = 5;

const HomePage = () => {
  const [devices, setDevices] = useState([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showExtraInfo, setShowExtraInfo] = useState(false);

  const loadMoreDevices = useCallback(async (offset) => {
    setIsLoading(true);
    setError(null);
    try {
      const { items, total: totalCount } = await fetchDevicesPage(PAGE_SIZE, offset);
      setDevices((prev) => (offset === 0 ? items : [...prev, ...items]));
      setTotal(totalCount);
    } catch (err) {
      console.error("Failed to fetch devices:", err);
      setError("Server is unavailable. Failed to load hardware list.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMoreDevices(0);
  }, [loadMoreDevices]);

  const handleViewMore = useCallback(() => {
    setShowExtraInfo(true);
    loadMoreDevices(devices.length);
  }, [devices.length, loadMoreDevices]);

  return (
    <main className="home-main">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Next-Gen Telemetry & Embedded Hardware
          </h1>
          <p className="hero-description">
            Build reliable smart systems with industrial-grade ESP32 nodes, LoRaWAN gateways,
            and precision I2C environmental sensors. Designed for low-power automation.
          </p>
        </div>
      </section>

      <h2 className="home-section-title">
        Featured Hardware
      </h2>

      <ErrorBanner
        message={error}
        onRetry={() => loadMoreDevices(devices.length)}
        onClose={() => setError(null)}
        className="home-error-banner"
      />

      <section className="cards-grid">
        {devices.map((device) => (
          <DeviceCard key={device.id} device={device} />
        ))}
        {isLoading && <Loader />}
      </section>

      {!isLoading && !error && devices.length < total && (
        <div className="home-load-more">
          <PrimaryButton onClick={handleViewMore} className="btn-search">
            View more
          </PrimaryButton>
        </div>
      )}

      {showExtraInfo && (
        <section className="extra-articles">
          <div className="sidebar">
            <h3>Why LoRaWAN?</h3>
            <p className="extra-article-text">
              Long Range Wide Area Network protocol provides up to 15km telemetry transmission with minimal battery drain.
            </p>
          </div>
          <div className="sidebar">
            <h3>3.3V vs 5V Logic</h3>
            <p className="extra-article-text">
              Modern microcontrollers like ESP32 operate on 3.3V logic levels. Best practice is always use level shifters with 5V sensors.
            </p>
          </div>
        </section>
      )}
    </main>
  );
};

export default HomePage;