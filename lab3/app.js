document.addEventListener("DOMContentLoaded", () => {
  const initialData = [
    { id: 1, title: "ESP32 DevKit Node", description: "Wi-Fi + BLE module with ultra-low power consumption for IoT automation.", price: 15, type: "Controller" },
    { id: 2, title: "Raspberry Pi 4 (8GB)", description: "Compact single-board computer, Quad Core ARM Cortex-A72, 4K dual display.", price: 95, type: "Computer" },
    { id: 3, title: "BME280 Climate Sensor", description: "Environmental sensor measuring temperature, barometric pressure, and humidity.", price: 8, type: "Sensor" },
    { id: 4, title: "Relay 4-Channel Module", description: "5V optocoupled relay board for home appliance automated switching.", price: 12, type: "Actuator" },
    { id: 5, title: "LoRa Gateway Station", description: "Long-range outdoor industrial transmission base for telemetry gathering.", price: 240, type: "Network" },
    { id: 6, title: "Ultrasonic HC-SR04", description: "Distance measurement sensor using acoustic echo reflection pulse.", price: 4, type: "Sensor" }
  ];
  let currentData = [...initialData];

  const $ = (id) => document.getElementById(id);
  const cardsContainer = $("cards-container");

  function renderCards(list) {
    if (!list.length) {
      cardsContainer.innerHTML = "<p style='grid-column: 1/-1; text-align: center; color: #888;'>No devices found.</p>";
      return;
    }
    cardsContainer.innerHTML = list.map(item => `
      <article class="card" data-id="${item.id}">
        <div class="card-img-placeholder">No image</div>
        <div class="card-body">
          <span class="card-badge">${item.type}</span>
          <h4 class="card-title">${item.title}</h4>
          <div class="card-price">$${Number(item.price).toFixed(2)}</div>
          <p class="card-text">${item.description}</p>
        </div>
      </article>
    `).join("");
  }

  function applyCurrentFilters() {
    const q = $("search-input").value.trim().toLowerCase();
    currentData = initialData.filter(d => d.title.toLowerCase().includes(q) || d.description.toLowerCase().includes(q));

    const sortActions = {
      alphabetical: (a, b) => a.title.localeCompare(b.title),
      type: (a, b) => a.type.localeCompare(b.type),
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      default: (a, b) => a.id - b.id
    };
    currentData.sort(sortActions[$("sort-select").value] || sortActions.default);
    renderCards(currentData);
  }

  $("search-btn").onclick = applyCurrentFilters;
  $("search-input").onkeyup = (e) => e.key === "Enter" && applyCurrentFilters();
  $("sort-select").onchange = applyCurrentFilters;
  $("clear-btn").onclick = () => {
    $("search-input").value = "";
    $("sort-select").value = "default";
    $("total-price").textContent = "$0";
    currentData = [...initialData];
    renderCards(currentData);
  };

  $("count-btn").onclick = () => {
    const total = currentData.reduce((acc, item) => acc + Number(item.price), 0);
    $("total-price").textContent = `$${total.toFixed(2)}`;
  };

  renderCards(currentData);
});
