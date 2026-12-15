import React, { useState } from "react";
import { useDevices } from "../context/DeviceContext";
import HeroSection from "../components/HeroSection";
import DeviceCard from "../components/DeviceCard";
import PrimaryButton from "../components/PrimaryButton";

const HomePage = () => {
  const { devices } = useDevices();
  const [visibleCount, setVisibleCount] = useState(5);
  const [showExtraInfo, setShowExtraInfo] = useState(false);

  const handleViewMore = () => {
    setVisibleCount((prev) => prev + 5);
    setShowExtraInfo(true);
  };

  return (
    <main style={{ padding: "30px" }}>
      <HeroSection />

      <h2 style={{ margin: "30px 0 15px", fontWeight: 300, textTransform: "uppercase", color: "#069ca1" }}>
        Featured Hardware
      </h2>
      <section className="cards-grid">
        {devices.slice(0, visibleCount).map((device) => (
          <DeviceCard key={device.id} device={device} />
        ))}
      </section>

      {visibleCount < devices.length && (
        <div style={{ textAlign: "center", marginTop: "30px" }}>
          <PrimaryButton onClick={handleViewMore} className="btn-search">
            View more
          </PrimaryButton>
        </div>
      )}

      {showExtraInfo && (
        <section className="extra-articles" style={{ marginTop: "25px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" }}>
          <div className="sidebar" style={{ width: "100%" }}>
            <h3>Why LoRaWAN?</h3>
            <p style={{ color: "#ccc", fontSize: "14px" }}>
              Long Range Wide Area Network protocol provides up to 15km telemetry transmission with minimal battery drain.
            </p>
          </div>
          <div className="sidebar" style={{ width: "100%" }}>
            <h3>3.3V vs 5V Logic</h3>
            <p style={{ color: "#ccc", fontSize: "14px" }}>
              Modern microcontrollers like ESP32 operate on 3.3V logic levels. Best practice is always use level shifters with 5V sensors.
            </p>
          </div>
        </section>
      )}
    </main>
  );
};

export default HomePage;
