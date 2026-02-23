/*
    instruction: This file defines the routes for managing service records.
    - `GET /services?vehicle=xxx`: Get all service records for a specific vehicle
    - `POST /services`: Create a new service record for a vehicle
*/

const express = require("express");
const serviceController = require("../controllers/service");
const router = express.Router();

router.get("/", serviceController.getServicesByVehicle);

router.post("/", serviceController.createService);

module.exports = router;
