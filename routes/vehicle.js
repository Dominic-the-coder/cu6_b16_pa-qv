/*
    instruction: setup the vehicle routes according to the following requirements:
    - `GET /vehicles`: List all vehicles with sorting, pagination and filtering
    - `GET /vehicles/:id`: Get a specific vehicle by its id
    - `POST /vehicles`: Add a new vehicle
    - `PUT /vehicles/:id`: Update a vehicle
    - `DELETE /vehicles/:id`: Delete a vehicle
*/

const express = require("express");
const vehicleController = require("../controllers/vehicle");
const router = express.Router();

router.post("/", vehicleController.AddNewVehicle);

router.get("/", vehicleController.getVehicles);

router.get("/:id", vehicleController.getVehicle);

router.put("/:id", vehicleController.updateVehicle);

router.delete("/:id", vehicleController.deleteVehicle);

module.exports = router;
