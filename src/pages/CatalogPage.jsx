import React, { useState, useEffect } from "react";
import { fetchDevices } from "../api/deviceApi";
import DeviceCard from "../components/DeviceCard";
import Select from "../components/Select";
import PrimaryButton from "../components/PrimaryButton";
import Loader from "../components/Loader";
import ErrorBanner from "../components/ErrorBanner";
import "./CatalogPage.css";

const CatalogPage = () => {
  const [catalogDevices, setCatalogDevices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("ALL");
  const [selectedVoltage, setSelectedVoltage] = useState("ALL");
  const [sortOrder, setSortOrder] = useState("default");

  useEffect(() => {
    const timer = setTimeout(async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchDevices({
          search: searchQuery,
          type: selectedType,
          voltage: selectedVoltage,
          sort: sortOrder
        });
        setCatalogDevices(data);
      } catch (err) {
        console.error("Error fetching catalog:", err);
        setCatalogDevices([]);
        setError("Server is unavailable. Unable to fetch catalog devices.");
      } finally {
        setIsLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery, selectedType, selectedVoltage, sortOrder, retryCount]);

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
            className="catalog-search-input"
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
            { value: "Network", label: "Network" },
            { value: "Module", label: "Module" }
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
        <ErrorBanner
          message={error}
          onRetry={() => setRetryCount((prev) => prev + 1)}
          onClose={() => setError(null)}
          className="catalog-error-banner"
        />

        {isLoading ? (
          <Loader />
        ) : catalogDevices.length > 0 ? (
          catalogDevices.map((device) => (
            <DeviceCard key={device.id} device={device} />
          ))
        ) : !error ? (
          <p className="catalog-empty-message">
            No devices match your filter criteria.
          </p>
        ) : null}
      </section>
    </main>
  );
};

export default CatalogPage;