import React, { useState } from "react";
import { useDevices } from "../context/DeviceContext";
import DeviceCard from "../components/DeviceCard";
import Select from "../components/Select";
import PrimaryButton from "../components/PrimaryButton";

const CatalogPage = () => {
  const { devices } = useDevices();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("ALL");
  const [selectedVoltage, setSelectedVoltage] = useState("ALL");
  const [sortOrder, setSortOrder] = useState("default");

  const filteredDevices = devices
    .filter((item) => {
      const matchesType = selectedType === "ALL" || item.type === selectedType;
      const matchesVoltage = selectedVoltage === "ALL" || item.voltage === selectedVoltage;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.wireless.toLowerCase().includes(q);

      return matchesType && matchesVoltage && matchesSearch;
    })
    .sort((a, b) => {
      if (sortOrder === "price-asc") return a.price - b.price;
      if (sortOrder === "price-desc") return b.price - a.price;
      if (sortOrder === "alphabetical") return a.title.localeCompare(b.title);
      return a.id - b.id;
    });

  const handleReset = () => {
    setSearchQuery("");
    setSelectedType("ALL");
    setSelectedVoltage("ALL");
    setSortOrder("default");
  };

  return (
    <main className="container">
      <aside className="sidebar">
        <h3>Filter & Search</h3>

        <div className="control-group">
          <label>Search by text:</label>
          <input
            type="text"
            id="search-input"
            style={{ width: "100%", minWidth: "unset", marginTop: "6px" }}
            placeholder="Title, description, interface..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <Select
          label="Device Type:"
          value={selectedType}
          onChange={setSelectedType}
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
          value={selectedVoltage}
          onChange={setSelectedVoltage}
          options={[
            { value: "ALL", label: "All Voltages" },
            { value: "3.3V", label: "3.3V" },
            { value: "5V", label: "5V" },
            { value: "12V", label: "12V" }
          ]}
        />

        <Select
          label="Sort by:"
          value={sortOrder}
          onChange={setSortOrder}
          options={[
            { value: "default", label: "Default" },
            { value: "alphabetical", label: "Name (A - Z)" },
            { value: "price-asc", label: "Price (Low to High)" },
            { value: "price-desc", label: "Price (High to Low)" }
          ]}
        />

        <hr />
        <PrimaryButton className="btn-clear" onClick={handleReset}>
          Reset Filters
        </PrimaryButton>
      </aside>

      <section className="cards-grid">
        {filteredDevices.length > 0 ? (
          filteredDevices.map((device) => (
            <DeviceCard key={device.id} device={device} />
          ))
        ) : (
          <p style={{ gridColumn: "1/-1", textAlign: "center", color: "#888" }}>
            No devices match your filter criteria.
          </p>
        )}
      </section>
    </main>
  );
};

export default CatalogPage;