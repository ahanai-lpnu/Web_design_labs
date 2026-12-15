import React from "react";
import devices from "../data/devices";
import HeroSection from "../components/HeroSection";
import DeviceCard from "../components/DeviceCard";
import PrimaryButton from "../components/PrimaryButton";

const HomePage = () => {
  const featuredDevices = devices.slice(0, 5);

  return (
    <main style={{ padding: "30px" }}>
      <HeroSection />

      <h2 style={{ margin: "30px 0 15px", fontWeight: 300, textTransform: "uppercase", color: "#069ca1" }}>
        Featured Hardware
      </h2>
      <section className="cards-grid">
        {featuredDevices.map((device) => (
          <DeviceCard key={device.id} device={device} />
        ))}
      </section>

      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <PrimaryButton className="btn-search">
          View more
        </PrimaryButton>
      </div>
    </main>
  );
};

export default HomePage;
