/*
    instruction: setup the vehicle schema according to the following requirements:
    - plateNumber: (String, required)
    - mechanic: (ObjectId, ref: 'Mechanic', required)
    - appointmentDate: (Date, required)
    - model: (String, required)
    - type: (String)
    - issue: (String)
*/

const mongoose = require("mongoose");

const VehicleSchema = new mongoose.Schema({
    plateNumber: {
        type: String,
        required: true,
    },
    mechanic: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Mechanic",
        required: true,
    },
    appointmentDate: {
        type: Date,
        required: true,
    },
    model: {
        type: String,
        required: true,
    },
    type: {
        type: String,
    },
    issue: {
        type: String,
    },
}, { timestamps: true });

module.exports = mongoose.model("Vehicle", VehicleSchema);
