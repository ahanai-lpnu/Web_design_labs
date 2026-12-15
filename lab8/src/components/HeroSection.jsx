import React from "react";

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1 style={{ color: "#069ca1", textTransform: "uppercase", marginBottom: "12px" }}>
          Next-Gen Telemetry &amp; Embedded Hardware
        </h1>
        <p style={{ color: "#d1d1d1", lineHeight: "1.6" }}>
          Build reliable smart systems with industrial-grade ESP32 nodes, LoRaWAN gateways,
          and precision I2C environmental sensors. Designed for low-power automation.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
