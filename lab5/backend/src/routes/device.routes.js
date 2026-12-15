const express = require("express");
const router = express.Router();
const deviceController = require("../controller/device.controller.js");

router.post("/", deviceController.create);
router.get("/", deviceController.findAll);
router.get("/:id", deviceController.findOne);
router.put("/:id", deviceController.update);
router.patch("/:id", deviceController.update);
router.delete("/:id", deviceController.delete);

module.exports = router;