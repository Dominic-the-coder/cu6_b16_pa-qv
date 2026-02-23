/*
    instruction: setup the service schema according to the following requirements:
    - vehicle: (ObjectId, ref: 'Vehicle', required)
    - customerName: (String, required)
    - email: (String, required)
    - phone: (String, required)
    - serviceDate: (Date, default: Date.now)
*/

const mongoose = require("mongoose");

const ServiceSchema = mongoose.Schema({
    vehicle: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Vehicle",
        require: true,
    },
    customerName: {
        type: String,
        require: true,
    },
    email: {
        type: String,
        require: true,
    },
    phone: {
        type: String,
        require: true,
    },
    serviceDate: {
        type:Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Service", ServiceSchema);
