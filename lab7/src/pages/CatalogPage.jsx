import React from "react";
import devices from "../data/devices";
import DeviceCard from "../components/DeviceCard";
import Select from "../components/Select";
import PrimaryButton from "../components/PrimaryButton";

const CatalogPage = () => {
  return (
    <main className="container">
      <aside className="sidebar">
        <h3>Filter &amp; Search</h3>

        <div className="control-group">
          <label>Search by text:</label>
          <input
            type="text"
            id="search-input"
            style={{ width: "100%", minWidth: "unset", marginTop: "6px" }}
            placeholder="Title, description, interface..."
          />
        </div>

        <Select
          label="Device Type:"
          options={[
            { value: "ALL", label: "All Types" },
            { value: "Controller", label: "Controller" },
            { value: "Computer", label: "Computer" },
            { value: "Sensor", label: "Sensor" },
            { value: "Actuator", label: "Actuator" },
            { value: "Network", label: "Network" }
          ]}
        />

        <Select
          label="Operating Voltage:"
          options={[
            { value: "ALL", label: "All Voltages" },
            { value: "3.3V", label: "3.3V" },
            { value: "5V", label: "5V" },
            { value: "12V", label: "12V" }
          ]}
        />

        <Select
          label="Sort by:"
          options={[
            { value: "default", label: "Default" },
            { value: "alphabetical", label: "Name (A - Z)" },
            { value: "price-asc", label: "Price (Low to High)" },
            { value: "price-desc", label: "Price (High to Low)" }
          ]}
        />

        <hr />
        <PrimaryButton className="btn-clear">
          Reset Filters
        </PrimaryButton>
      </aside>

      <section className="cards-grid">
        {devices.map((device) => (
          <DeviceCard key={device.id} device={device} />
        ))}
      </section>
    </main>
  );
};

export default CatalogPage;
