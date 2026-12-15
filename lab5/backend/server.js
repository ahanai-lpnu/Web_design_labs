const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const deviceRoutes = require("./src/routes/device.routes.js");

const app = express();
const PORT = process.env.PORT || 5050;

app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use("/api/devices", deviceRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});