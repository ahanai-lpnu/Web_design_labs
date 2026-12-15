const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors({ exposedHeaders: ["X-Total-Count"] }));
app.use(express.json());

const devices = [
  { id: 1, title: "ESP32 DevKit Node", description: "Wi-Fi + BLE module with ultra-low power consumption for IoT automation.", price: 15, type: "Controller", voltage: "3.3V", wireless: "Wi-Fi / BLE" },
  { id: 2, title: "Raspberry Pi 4 (8GB)", description: "Compact single-board computer, Quad Core ARM Cortex-A72, 4K dual display.", price: 95, type: "Computer", voltage: "5V", wireless: "Wi-Fi / Ethernet" },
  { id: 3, title: "BME280 Climate Sensor", description: "Environmental sensor measuring temperature, barometric pressure, and humidity.", price: 8, type: "Sensor", voltage: "3.3V", wireless: "I2C / SPI" },
  { id: 4, title: "Relay 4-Channel Module", description: "5V optocoupled relay board for home appliance automated switching.", price: 12, type: "Actuator", voltage: "5V", wireless: "GPIO" },
  { id: 5, title: "LoRa Gateway Station", description: "Long-range outdoor industrial transmission base for telemetry gathering.", price: 240, type: "Network", voltage: "12V", wireless: "LoRaWAN" },
  { id: 6, title: "Ultrasonic HC-SR04", description: "Distance measurement sensor using acoustic echo reflection pulse.", price: 4, type: "Sensor", voltage: "5V", wireless: "GPIO" },
  { id: 7, title: "2-Channel Relay Module 5V", description: "Dual-channel relay module with optocoupler isolation for high-load appliance control.", price: 2.31, type: "Module", voltage: "5V", wireless: "GPIO" },
  { id: 8, title: "MB-102 Breadboard Kit", description: "Solderless prototyping breadboard with power supply module and jumper wires.", price: 5.58, type: "Kit", voltage: "3.3V / 5V", wireless: "GPIO" },
  { id: 9, title: "ESP32 DevKit 30-Pin Type-C", description: "Wi-Fi + BLE development board based on ESP-WROOM-32 with Type-C interface.", price: 5.63, type: "Controller", voltage: "3.3V", wireless: "Wi-Fi / BLE" },
  { id: 10, title: "Silicone Wire AWG", description: "Extra soft flexible tinned copper silicone electrical wire for batteries and electronics.", price: 0.69, type: "Cable", voltage: "N/A", wireless: "N/A" },
  { id: 11, title: "XT60H Connector Set", description: "Male and female high-current connectors with protective nylon sheath for RC and FPV.", price: 1.84, type: "Connector", voltage: "N/A", wireless: "N/A" },
  { id: 12, title: "Heating Cable 12k 33 Ohm", description: "Carbon fiber heating wire for floor heating and thermal insulation projects.", price: 3.62, type: "Heating", voltage: "220V", wireless: "N/A" },
  { id: 13, title: "LM2596HVS DC-DC Step-Down", description: "Adjustable step-down power supply module with high input voltage range.", price: 2.24, type: "Converter", voltage: "4.5-50V", wireless: "N/A" },
  { id: 14, title: "ESP32-CAM Wi-Fi + Camera", description: "Compact ESP32 module with OV2640 camera for wireless image and video streaming.", price: 9.99, type: "Controller", voltage: "3.3V", wireless: "Wi-Fi" },
  { id: 15, title: "DHT22 Temperature & Humidity", description: "Digital sensor for measuring temperature and humidity with high accuracy.", price: 5.99, type: "Sensor", voltage: "3.3V / 5V", wireless: "GPIO" },
  { id: 16, title: "NRF24L01+ Wireless Module", description: "2.4GHz transceiver module for wireless communication between microcontrollers.", price: 2.49, type: "Module", voltage: "3.3V", wireless: "SPI" },
  { id: 17, title: "OLED Display 0.96 inch", description: "Small monochrome OLED display module for microcontroller projects.", price: 3.99, type: "Display", voltage: "3.3V / 5V", wireless: "I2C" },
  { id: 18, title: "Stepper Motor NEMA 17", description: "Bipolar stepper motor for precise control in robotics and CNC applications.", price: 14.99, type: "Actuator", voltage: "12V", wireless: "N/A" },
  { id: 19, title: "ESP8266 NodeMCU Board", description: "Wi-Fi development board based on ESP8266 with USB interface for IoT projects.", price: 4.99, type: "Controller", voltage: "3.3V", wireless: "Wi-Fi" },
  { id: 20, title: "HC-05 Bluetooth Module", description: "Serial Bluetooth module for wireless communication with microcontrollers.", price: 3.49, type: "Module", voltage: "3.3V / 5V", wireless: "Bluetooth" }
];

// GET /api/devices?search=esp&type=Controller&voltage=3.3V&sort=price-asc
app.get("/api/devices", (req, res) => {
  const { search, type, voltage, sort } = req.query;
  let result = [...devices];

  if (search && search.trim() !== "") {
    const q = search.trim().toLowerCase();
    result = result.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.wireless.toLowerCase().includes(q)
    );
  }

  if (type && type !== "ALL") {
    result = result.filter((item) => item.type === type);
  }

  if (voltage && voltage !== "ALL") {
    result = result.filter((item) => item.voltage === voltage);
  }

  if (sort === "price-asc") {
    result.sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    result.sort((a, b) => b.price - a.price);
  } else if (sort === "alphabetical") {
    result.sort((a, b) => a.title.localeCompare(b.title));
  } else {
    result.sort((a, b) => a.id - b.id);
  }

  const total = result.length;
  res.set("X-Total-Count", total);

  const { limit, offset } = req.query;
  if (limit !== undefined && offset !== undefined) {
    const start = Number(offset);
    const end = start + Number(limit);
    result = result.slice(start, end);
  }

  setTimeout(() => {
    res.json(result);
  }, 300);
});

app.get("/api/devices/:id", (req, res) => {
  const device = devices.find((d) => d.id === Number(req.params.id));
  if (!device) {
    return res.status(404).json({ message: "Device not found" });
  }

  setTimeout(() => {
    res.json(device);
  }, 250);
});


// POST /login — mocked authentication endpoint
app.post("/login", (req, res) => {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  setTimeout(() => {
    res.json({
      success: true,
      message: "Login successful",
      user: {
        email: String(email).trim(),
      },
    });
  }, 300);
});

// POST /register — mocked registration endpoint
app.post("/register", (req, res) => {
  const { username, email, password } = req.body || {};

  if (!username || !email || !password) {
    return res.status(400).json({ message: "Username, email, and password are required" });
  }

  setTimeout(() => {
    res.status(201).json({
      success: true,
      message: "Registration successful",
      user: {
        username: String(username).trim(),
        email: String(email).trim(),
      },
    });
  }, 300);
});

app.listen(PORT, () => {
  console.log(`REST API server running on http://localhost:${PORT}`);
});