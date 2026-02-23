/*
    Instruction: setup the vehicle controller with the following functions:
    - getVehicles - Retrieve all vehicles (use `populate()` to get mechanic details)
    - getVehicle - Retrieve a specific vehicle (use `populate()` to get mechanic details)
    - AddNewVehicle - Add a new vehicle
    - updateVehicle - Update a vehicle
    - deleteVehicle - Delete a vehicle
*/

const Vehicle = require("../models/vehicle");

exports.getVehicles = async (req, res) => {
    try {
        const {
            category,
            sortBy = "date",
            sort = "asc",
            page = 1,
            limit = 10
        } = req.query;

        const parsedPage = Math.max(parseInt(page) || 1, 1);
        const parsedLimit = Math.max(parseInt(limit) || 10, 1);
        const skip = (parsedPage - 1) * parsedLimit;

        // Filtering
        const filter = {};
        if (category) {
            filter.category = category;
        }

        // Sorting (only allow title or date)
        let sortOption = {};
        if (["title", "date"].includes(sortBy)) {
            sortOption[sortBy] = sort === "desc" ? -1 : 1;
        }

        const vehicles = await Vehicle.find(filter)
            .populate("mechanic")
            .sort(sortOption)
            .skip(skip)
            .limit(parsedLimit);

        res.json(vehicles);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getVehicle = async (req, res) => {
    try {
        const vehicle = await Vehicle.findById(req.params.id).populate("mechanic");

        if (!vehicle) {
            return res.status(404).json({ message: "Vehicle not found" });
        }

        res.status(200).json(vehicle);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.AddNewVehicle = async (req, res) => {
    try {
        const newVehicle = new Vehicle(req.body);
        const savedVehicle = await newVehicle.save();
        res.status(201).json(savedVehicle);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.updateVehicle = async (req, res) => {
    try {
        const updatedVehicle = await Vehicle.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedVehicle) {
            return res.status(404).json({ message: "Vehicle not found" });
        }

        res.status(200).json(updatedVehicle);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deleteVehicle = async (req, res) => {
    try {
        const deletedVehicle = await Vehicle.findByIdAndDelete(req.params.id);

        if (!deletedVehicle) {
            return res.status(404).json({ message: "Vehicle not found" });
        }

        res.status(200).json({ message: "Vehicle deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
