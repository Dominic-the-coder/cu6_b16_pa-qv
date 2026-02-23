/*
    instruction: setup the mechanic controller with the following functions:
    - getMechanics - Retrieve all mechanics
    - getMechanic - Retrieve a specific mechanic
    - AddNewMechanic - Add a new mechanic
    - updateMechanic - Update a mechanic
    - deleteMechanic - Delete a mechanic
*/

const Mechanic = require("../models/mechanic");

exports.getMechanics = async (req, res) => {
    try {
        const mechanics = await Mechanic.find();
        res.status(200).json(mechanics);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getMechanic = async (req, res) => {
    try {
        const mechanic = await Mechanic.findById(req.params.id);

        if (!mechanic) {
            return res.status(404).json({ message: "Mechanic not found" });
        }

        res.status(200).json(mechanic);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.AddNewMechanic = async (req, res) => {
    try {
        const newMechanic = new Mechanic(req.body);
        const savedMechanic = await newMechanic.save();

        res.status(201).json(savedMechanic);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.updateMechanic = async (req, res) => {
    try {
        const updatedMechanic = await Mechanic.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedMechanic) {
            return res.status(404).json({ message: "Mechanic not found" });
        }

        res.status(200).json(updatedMechanic);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deleteMechanic = async (req, res) => {
    try {
        const deletedMechanic = await Mechanic.findByIdAndDelete(req.params.id);

        if (!deletedMechanic) {
            return res.status(404).json({ message: "Mechanic not found" });
        }

        res.status(200).json({ message: "Mechanic deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
