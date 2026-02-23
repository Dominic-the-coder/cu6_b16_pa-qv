/*
    instruction: setup the routes for the mechanic entity according to the following requirements:
    - `GET /mechanics`: List all mechanics
    - `GET /mechanics/:id`: Get a specific mechanic by its id
    - `POST /mechanics`: Add a new mechanic
    - `PUT /mechanics/:id`: Update a mechanic
    - `DELETE /mechanics/:id`: Delete a mechanic
*/

const express = require("express");
const mechanicController = require("../controllers/mechanic");
const router = express.Router();

router.post("/", mechanicController.AddNewMechanic);

router.get("/", mechanicController.getMechanics);

router.get("/:id", mechanicController.getMechanic);

router.put("/:id", mechanicController.updateMechanic);

router.delete("/:id", mechanicController.deleteMechanic);

module.exports = router;
