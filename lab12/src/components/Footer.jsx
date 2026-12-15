import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand-block">
          <span className="brand">IoT Hardware Store</span>
          <p className="footer-tagline">
            Industrial & DIY Telemetry Modules, Controllers, and Sensors.
          </p>
        </div>
      </div>
      <hr className="footer-divider" />
      <p className="footer-legal">
        Intellectual Property Protection - Privacy Policy - Sitemap - Terms of Use - Information for EU consumers - Legal Information / Imprint - Transaction Services Agreement for non-EU/UK Consumers - Terms and Conditions for EU/EEA/UK Consumers
      </p>
    </footer>
  );
};

export default Footer;