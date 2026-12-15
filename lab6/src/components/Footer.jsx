import React from "react";

const Footer = () => {
  return (
    <footer className="footer" style={{ marginLeft: "20px", marginRight: "20px" }}>
      <div className="footer-top">
        <div style={{textAlign: "center"}}>
          <span className="brand">IoT Hardware Store</span>
          <p style={{ color: "#888", fontSize: "13px", marginTop: "6px" }}>
            Industrial & DIY Telemetry Modules, Controllers, and Sensors.
          </p>
        </div>
      </div>
      <hr style={{ borderColor: "#2d2d2d", margin: "15px 0" }} />
      <p style={{ textAlign: "center", fontSize: "12px", color: "#777", marginBottom: "10px" }}>
        Intellectual Property Protection - Privacy Policy - Sitemap - Terms of Use - Information for EU consumers - Legal Information / Imprint - Transaction Services Agreement for non-EU/UK Consumers - Terms and Conditions for EU/EEA/UK Consumers
      </p>
    </footer>
  );
};

export default Footer;