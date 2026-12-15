document.addEventListener("DOMContentLoaded", () => {
  let initialData = [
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
  const createForm = $("create-device-form");
  const editForm = $("edit-device-form");
  const modal = $("metro-modal");

  function switchTab(targetTab) {
    ["view-page", "create-page", "edit-page"].forEach(id => $(id).classList.toggle("hidden", id !== targetTab));
    $("nav-search-bar").classList.toggle("hidden", targetTab !== "view-page");
    $("tab-view-btn").classList.toggle("active", targetTab === "view-page");
    $("tab-create-btn").classList.toggle("active", targetTab === "create-page");
  }
  $("tab-view-btn").onclick = () => switchTab("view-page");
  $("tab-create-btn").onclick = () => switchTab("create-page");

  const showModal = (msg) => { $("modal-message").textContent = msg; modal.classList.remove("hidden"); };
  const hideModal = () => modal.classList.add("hidden");
  $("modal-ok-btn").onclick = $("modal-close-icon").onclick = hideModal;
  modal.onclick = (e) => e.target === modal && hideModal();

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
          <div class="card-actions">
            <button class="btn btn-edit" data-action="edit" data-id="${item.id}">Edit</button>
            <button class="btn btn-remove" data-action="remove" data-id="${item.id}">Remove</button>
          </div>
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

  cardsContainer.onclick = (e) => {
    const { action, id } = e.target.dataset;
    if (!action) return;
    const numId = Number(id);

    if (action === "remove") {
      initialData = initialData.filter(item => item.id !== numId);
      applyCurrentFilters();
    } else if (action === "edit") {
      const dev = initialData.find(item => item.id === numId);
      if (!dev) return;
      $("edit-device-id").value = dev.id;
      $("edit-device-title").value = dev.title;
      $("edit-device-description").value = dev.description;
      $("edit-device-price").value = dev.price;
      $("edit-device-type").value = dev.type;
      switchTab("edit-page");
    }
  };

  createForm.onsubmit = (e) => {
    e.preventDefault();

    const title = $("device-title").value.trim();
    const description = $("device-description").value.trim();
    const price = parseFloat($("device-price").value);
    const type = $("device-type").value;

    if (!createForm.checkValidity() || !title || title.length < 2 || !description || description.length < 5 || isNaN(price) || price <= 0 || !type) {
      showModal("Please fill in all fields correctly (title 2–40 chars, description 5–250 chars, valid price 0.01–99999).");
      return;
    }

    initialData.push({
      id: Date.now(),
      title,
      description,
      price,
      type
    });

    createForm.reset();
    applyCurrentFilters();
    switchTab("view-page");
  };

  editForm.onsubmit = (e) => {
    e.preventDefault();

    const id = Number($("edit-device-id").value);
    const title = $("edit-device-title").value.trim();
    const description = $("edit-device-description").value.trim();
    const price = parseFloat($("edit-device-price").value);
    const type = $("edit-device-type").value;

    if (!editForm.checkValidity() || !title || title.length < 2 || !description || description.length < 5 || isNaN(price) || price <= 0 || !type) {
      showModal("Please check edit fields (title 2–40 chars, description 5–250 chars, valid price 0.01–99999).");
      return;
    }

    initialData = initialData.map(item => item.id === id ? {
      ...item,
      title,
      description,
      price,
      type
    } : item);

    applyCurrentFilters();
    switchTab("view-page");
  };

  renderCards(currentData);
});
