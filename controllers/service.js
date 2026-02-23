/*
    instruction: setup the controller functions to handle service records
    - getServicesByVehicle - Retrieve all service records for a specific vehicle (use `populate()` to get vehicle details)
    - createService - Create a new service record for a vehicle (ensure no duplicate service records for the same email and vehicle)
*/

const Service = require("../models/service");
const Vehicle = require("../models/vehicle");

exports.getServicesByVehicle = async (req, res) => {
    try {
        const { vehicle } = req.query;

        if (!vehicle) {
            return res.status(400).json({ message: "Vehicle ID is required" });
        }

        const services = await Service.find({ vehicle })
            .populate("vehicle");

        res.status(200).json(services);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createService = async (req, res) => {
    try {
        const { email, vehicle } = req.body;

        if (!email || !vehicle) {
            return res.status(400).json({
                message: "Email and Vehicle ID are required"
            });
        }

        const existingService = await Service.findOne({ email, vehicle });

        if (existingService) {
            return res.status(400).json({
                message: "Service record already exists for this email and vehicle"
            });
        }

        const newService = new Service(req.body);
        const savedService = await newService.save();

        res.status(201).json(savedService);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
