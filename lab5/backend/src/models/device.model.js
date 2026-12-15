const Sequelize = require("sequelize");
const db = require("./db.js");

const Device = db.define("device", {
  title: {
    type: Sequelize.STRING(40),
    allowNull: false
  },
  description: {
    type: Sequelize.STRING(250),
    allowNull: false
  },
  price: {
    type: Sequelize.FLOAT,
    allowNull: false
  },
  type: {
    type: Sequelize.STRING(30),
    allowNull: false
  }
});

Device.sync().then(async () => {
  console.log("Database & devices table synced.");
  const count = await Device.count();
  if (count === 0) {
    await Device.bulkCreate([
      { title: "ESP32 DevKit Node", description: "Wi-Fi + BLE module with ultra-low power consumption for IoT automation.", price: 15, type: "Controller" },
      { title: "Raspberry Pi 4 (8GB)", description: "Compact single-board computer, Quad Core ARM Cortex-A72, 4K dual display.", price: 95, type: "Computer" },
      { title: "BME280 Climate Sensor", description: "Environmental sensor measuring temperature, barometric pressure, and humidity.", price: 8, type: "Sensor" },
      { title: "Relay 4-Channel Module", description: "5V optocoupled relay board for home appliance automated switching.", price: 12, type: "Actuator" },
      { title: "LoRa Gateway Station", description: "Long-range outdoor industrial transmission base for telemetry gathering.", price: 240, type: "Network" },
      { title: "Ultrasonic HC-SR04", description: "Distance measurement sensor using acoustic echo reflection pulse.", price: 4, type: "Sensor" }
    ]);
    console.log("Initial 6 devices seeded into database.");
  }
});

module.exports = Device;